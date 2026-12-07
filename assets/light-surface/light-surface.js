"use strict";var AsphericLightSurface=(()=>{var Ao=Object.defineProperty;var mu=Object.getOwnPropertyDescriptor;var gu=Object.getOwnPropertyNames;var vu=Object.prototype.hasOwnProperty;var xu=(i,e)=>{for(var t in e)Ao(i,t,{get:e[t],enumerable:!0})},yu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of gu(e))!vu.call(i,s)&&s!==t&&Ao(i,s,{get:()=>e[s],enumerable:!(n=mu(e,s))||n.enumerable});return i};var _u=i=>yu(Ao({},"__esModule",{value:!0}),i);var L0={};xu(L0,{CHAPTERS:()=>jn,STAGES:()=>sc,createStandaloneEngine:()=>_0,destroy:()=>P0,getState:()=>I0,mountLightSurface:()=>pu,renderDeterministic:()=>R0,setAutoTour:()=>C0,setIncoherentCompare:()=>A0,setInputPreset:()=>E0,setScenario:()=>b0,setSlitAlpha:()=>T0,setStage:()=>M0,setStageProgress:()=>S0,setWeightGamma:()=>w0});var Mu=[0,1,2,3,4,5,6,7],Su=[3,4,2,5,1,6,0,7],jn=[{index:0,code:"01",tag:"[01 / SINGLE-SLIT FAN]",shortLabel:"Single Slit",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 SINGLE-SLIT FAN",title:"Single-Slit Diffraction on Blank LiNbO\u2083",lead:"A concrete real-world input enters, starting with Slit 4 (S4) firing alone on blank lithium niobate (\u03B3 = 0).",body:"Feed an 8\xD78 handwritten digit, a 440 Hz audio waveform, or an LLM next-token prompt directly into the optical slab. With only Slit 4 active and zero programmed weights, 1550 nm light spreads into a wide hyperbolic Huygens divergence fan and lands as a weak, flat ~2\u20133% glow across the eight detectors.",formulaLabel:"SINGLE-SLIT HUYGENS FAN",formulaValue:"E(x, z) = x\u0302\u2084 \xB7 G\u2084\u2070(x, z),   \u03B3 = 0,   P_out \u2248 2\u20133% peak",accentColor:"#38bdf8",camera:{eye:[6.4,5.1,7.2],target:[0,.14,-.35],fov:38}},{index:1,code:"02",tag:"[02 / MULTI-SLIT INTERFERENCE]",shortLabel:"Young Fringes",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 YOUNG FRINGES",title:"Multi-Slit Interference & Talbot Carpet",lead:"Slits S5, S3, and S6 ignite sequentially \u2014 carving unmistakable Young interference fringes and dark nodal valleys.",body:"Even on blank LiNbO\u2083 (\u03B3 = 0), overlapping coherent beams immediately interfere inside the crystal. Mid-slab between z \u2248 0.59 L and 0.71 L, constructive ridges and deep zero-intensity nodal valleys self-assemble into a Talbot carpet \u2014 the raw wave-optics substrate of linear superposition.",formulaLabel:"MULTI-SLIT SUPERPOSITION",formulaValue:"E(x, z) = \u03A3\u2098 \u03B1\u2098 x\u0302\u2098 G\u2098\u2070(x, z),   Talbot z \u2248 0.59\u20130.71 L",accentColor:"#60a5fa",camera:{eye:[5.4,5.95,6.8],target:[0,.18,.12],fov:37}},{index:2,code:"03",tag:"[03 / WEIGHT COMPILATION]",shortLabel:"Pockels Cutaway",topologyCode:"V03",topologyBadge:"V03 \xB7 EXPLODED POCKELS CUTAWAY",title:"Compiled Neural Weights \u2192 \u0394n(x, z)",lead:"All eight slits engage as compiled weights ramp on (\u03B3: 0 \u2192 1), bending flat uncertainty into a sharp ground-truth prediction.",body:"A projected control field drives the electro-optic Pockels effect (r\u2083\u2083 = 30.8 pm/V), writing positive (+\u0394n, emerald) and negative (\u2212\u0394n, coral) refractive-index shifts across the crystal. We can already take existing model weights and compile them directly into this Light Surface optical multiply \u2014 steering coherent light straight onto the winning detector and reprogramming milliseconds later.",formulaLabel:"POCKELS COUPLING",formulaValue:"\u0394n(x, z) = \u2212\xBD n\u2080\xB3 r\u2083\u2083 E_ctrl(x, z) \u21D0 W,   \u03B3: 0 \u2192 1",accentColor:"#34d399",camera:{eye:[8.25,4.4,5.55],target:[0,.62,0],fov:39}},{index:3,code:"04",tag:"[04 / SIGNED ADDITION & SUBTRACTION]",shortLabel:"Phase + Veil",topologyCode:"V07",topologyBadge:"V07 \xB7 COMPLEX PHASE + GHOST VEIL",title:"Constructive Addition (+) & Destructive Subtraction (\u2212)",lead:"Coherent interference relocates energy \u0394I = I_coh \u2212 I_inc against the translucent ghost incoherent veil.",body:"Height encodes optical intensity |E|\xB2 while the ghost veil shows the incoherent baseline \u03A3|E\u2098|\xB2 without phase coherence. Inspect the live phasor walk in the console: at the winning detector, all eight complex slit arrows align tip-to-tail into a long constructive vector (+); at cancelled detectors, \u03C0-shifted arrows curl back near zero (\u2212) to execute exact signed subtraction in flight.",formulaLabel:"INTERFERENCE EXCESS",formulaValue:"\u0394I = I_coh \u2212 I_inc = |\u03A3\u2098 E\u2098|\xB2 \u2212 \u03A3\u2098 |E\u2098|\xB2",accentColor:"#a78bfa",camera:{eye:[5.85,3.65,6.65],target:[0,.28,.15],fov:38}},{index:4,code:"05",tag:"[05 / CONVERGENCE METROLOGY]",shortLabel:"Poynting Flow",topologyCode:"V10",topologyBadge:"V10 \xB7 ISO-CONTOURS + POYNTING FLOW",title:"Iso-Contours & Poynting Flux Convergence",lead:"Precision 3D elevation contours and Poynting streamlines track divergence (\u03BA < 0) into detector convergence (\u03BA > 0).",body:"Sub-pixel topographic contours map constant-intensity wavefronts across the 4 mm slab while exact Poynting flux streamlines follow energy transport \u03C8(x, z). Light diverges outward from all eight input slits (\u03BA < 0) before the compiled refractive-index landscape funnels power into a sharp convergence basin (\u03BA > 0) onto the winning photodiode.",formulaLabel:"POYNTING CONVERGENCE",formulaValue:"v = J\u2093 / I,   \u03BA = \u2212\u2202\u2093v   (\u03BA < 0 fan \u2192 \u03BA > 0 focus)",accentColor:"#bae6fd",camera:{eye:[3.65,7.65,6.75],target:[0,.15,0],fov:37}},{index:5,code:"06",tag:"[06 / SUPERPOSITION & PREDICTION]",shortLabel:"Logit Pillars",topologyCode:"V04",topologyBadge:"V04 \xB7 RIDGELINES + 3D LOGIT PILLARS",title:"1 \u2192 8 Superlinear Buildup & 3D Logit Readout",lead:"Step slits 1 through 8 left-to-right and watch the winning 3D crystal pillar climb superlinearly over ghost wire pillars.",body:'Because coherent amplitudes sum before squaring, activating slits sequentially boosts the winning detector quadratically (~2% \u2192 12% \u2192 27% \u2192 48% \u2192 100%) \u2014 achieving 33\xD7\u201364\xD7 coherent gain over the ghost incoherent wire pillars while wrong classes remain dark. Scrub 1 \u2192 8, solo individual slits, or hold "No Interference" to inspect the optical multiply live.',formulaLabel:"COHERENT SUPERLINEAR GAIN",formulaValue:"P_coh(k) = |\u03A3\u2098\u208C\u2081\u1D4F A\u2098|\xB2 \u221D k\xB2   (33\xD7\u201364\xD7 vs P_inc)",accentColor:"#38bdf8",camera:{eye:[5.95,4.45,8.2],target:[.05,.34,.45],fov:39}}],sc=jn,xn=5;function Ee(i,e,t){return i<e?e:i>t?t:i}function Nt(i,e,t){if(e===i)return t<i?0:1;let n=Ee((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Gi(i,e="lr"){let t=Ee(i,0,8),n=e==="center"?Su:Mu,s=[0,0,0,0,0,0,0,0];for(let r=0;r<8;r++){let a=n[r];s[a]=Nt(r,r+1,t)}return s}function Qn(i){let e=Ee(i,0,xn),t=[0,0,0,1,0,0,0,0],n=0;if(e<=1)t[3]=1,t[4]=Nt(.14,.4,e),t[2]=Nt(.4,.66,e),t[5]=Nt(.66,.94,e),n=0;else if(e<=2){let s=e-1;t[3]=1,t[4]=1,t[2]=1,t[5]=1;let r=Nt(.04,.34,s),a=Nt(.2,.5,s);t[1]=r,t[6]=r,t[0]=a,t[7]=a,n=Nt(.32,.96,s)}else t[0]=1,t[1]=1,t[2]=1,t[3]=1,t[4]=1,t[5]=1,t[6]=1,t[7]=1,n=1;return{slitAlpha:t,weightGamma:n}}function Wi(i){return Ee(Math.round(i),0,xn)}var bu=new Uint8Array(new Uint16Array([255]).buffer)[0]===255,Co=null;function Eu(){let i=new Float32Array(65536);for(let e=0;e<65536;e++){let t=e>>>15&1,n=e>>>10&31,s=e&1023,r;n===0?s===0?r=t?-0:0:r=(t?-1:1)*s*5960464477539063e-23:n===31?r=s===0?t?-1/0:1/0:Number.NaN:r=(t?-1:1)*Math.pow(2,n-15)*(1+s*.0009765625),i[e]=r}return i}function Tu(){return Co||(Co=Eu()),Co}var rc=new Float32Array(1),wu=new Uint32Array(rc.buffer);function ac(i){rc[0]=i;let e=wu[0],t=e>>>16&32768,n=e&2147483647;if(n>=2139095040)return n>2139095040?t|32256|n>>>13&1023:t|31744;if(n>1199566847)return t|31744;if(n<947912704){if(n<855638016)return t;let l=n>>>23,c=n&8388607|8388608,h=126-l,d=1<<h-1,f=c>>>h&1,p=c+d-1+f>>>h;return t|p}let s=(n>>>23)-112,r=n&8388607,a=r>>>13&1,o=r+4095+a;return o>=8388608?t|s+1<<10:t|s<<10|o>>>13}function Au(i){if(typeof atob=="function"){let n=atob(i),s=n.length,r=new Uint8Array(s);for(let a=0;a<s;a++)r[a]=n.charCodeAt(a);return r.buffer}let e=Buffer.from(i,"base64"),t=new Uint8Array(e.byteLength);return t.set(e),t.buffer}function Cu(i){if(typeof i=="string")return Au(i);if(i instanceof Uint8Array){let e=new Uint8Array(i.byteLength);return e.set(i),e.buffer}return i}function oc(i,e){if(bu){let s=new Uint16Array(i,0,e),r=new Uint16Array(e);return r.set(s),r}let t=new DataView(i),n=new Uint16Array(e);for(let s=0;s<e;s++)n[s]=t.getUint16(s*2,!0);return n}function lc(i,e,t,n="scenario.green.f16"){let s=e*t,r=4*s*4,a=r*2;if(i.byteLength<a)throw new Error(`Green's basis binary ${n} truncated: got ${i.byteLength} bytes, expected ${a}`);let o=oc(i,r),l=Tu(),c=new Array(8),h=new Array(8);for(let d=0;d<8;d++)c[d]=new Float32Array(s),h[d]=new Float32Array(s);for(let d=0;d<4;d++){let f=d<<1,p=f+1,g=c[f],v=h[f],m=c[p],u=h[p],E=d*s*4;for(let M=0;M<s;M++){let y=E+(M<<2);g[M]=l[o[y]],v[M]=l[o[y+1]],m[M]=l[o[y+2]],u[M]=l[o[y+3]]}}return{greenRe:c,greenIm:h,greenHalfRaw:o}}function cc(i,e,t,n){let s=t*n,r=s*2;if(i.byteLength<r)throw new Error(`Delta-n binary ${e.deltaNFile} truncated: got ${i.byteLength} bytes, expected ${r}`);let a=oc(i,s),o=new Float32Array(s),l=1/65535,c=e.refs.dnMin,h=e.refs.dnMax-c,d=1/Math.max(e.refs.dnAbsMax,Math.abs(c),Math.abs(e.refs.dnMax),1e-12);for(let f=0;f<s;f++){let g=(c+a[f]*l*h)*d;o[f]=g<-1?-1:g>1?1:g}return o}function xr(i){let{nx:e,nz:t,kDiff:n,modeSigma:s,channelX:r}=i,a=r.length,o=e*t,l=2/e,c=1/Math.max(1,t-1),h=s*s,d=1/h,f=new Float64Array(e);for(let m=0;m<e;m++)f[m]=-1+(m+.5)*l;let p=new Array(a),g=new Array(a),v=new Float64Array(a);for(let m=0;m<a;m++){p[m]=new Float32Array(o),g[m]=new Float32Array(o);let u=r[m],E=0;for(let M=0;M<e;M++){let y=f[M]-u;E+=Math.exp(-y*y*d)}v[m]=1/Math.sqrt(Math.max(l*E,1e-18))}for(let m=0;m<t;m++){let u=m*c,E=h,M=2*n*u,y=E*E+M*M,L=Math.sqrt(y),P=Math.sqrt(h/L),A=.5*Math.atan2(M,E),I=P*Math.cos(A),S=-P*Math.sin(A),x=.5/y,R=E*x,k=M*x,b=Math.sqrt(24/R),N=1/l,X=m*e;for(let O=0;O<a;O++){let q=r[O],H=v[O],$=H*I,oe=H*S,ue=p[O],me=g[O],Me=Math.max(0,Math.floor((q-b+1)*N)),Z=Math.min(e-1,Math.ceil((q+b+1)*N));for(let ee=Me;ee<=Z;ee++){let ce=f[ee]-q,he=ce*ce,Ce=he*R;if(Ce>24)continue;let Fe=Math.exp(-Ce),Ie=he*k,Pe=Math.cos(Ie),Xe=Math.sin(Ie);ue[X+ee]=Fe*($*Pe-oe*Xe),me[X+ee]=Fe*($*Xe+oe*Pe)}}}return{nx:e,nz:t,greenRe:p,greenIm:g}}function vr(){return typeof window<"u"&&window.__ASPHERIC_BAKED_DATA__?window.__ASPHERIC_BAKED_DATA__:null}function gr(i,e){let t=i.binaries?.[e];return t?Cu(t):null}var Ro=new Map,yi=!1;function hc(i){if(typeof document>"u")return Promise.reject(new Error(`Cannot load script fallback ${i} without DOM`));let e=Ro.get(i);if(e)return e;let t=new Promise((n,s)=>{let r=document.createElement("script");r.src=i,r.async=!0,r.onload=()=>n(),r.onerror=()=>{Ro.delete(i),s(new Error(`Failed to load JS fallback payload: ${i}`))},document.head.appendChild(r)});return Ro.set(i,t),t}async function Ru(i){let e=vr();if(e&&e.manifest&&e.manifest.version===2)return{manifest:e.manifest,source:"embedded"};if(!yi)try{let n=await fetch(`${i}/manifest.json`,{cache:"default"});if(n.ok){let s=await n.json();if(s.version!==2)throw new Error(`Expected Light Surface manifest version 2, got ${String(s.version)}`);return{manifest:s,source:"network"}}yi=!0}catch{yi=!0}await hc(`${i}/manifest.js`);let t=vr();if(t&&t.manifest&&t.manifest.version===2)return{manifest:t.manifest,source:"embedded"};throw new Error(`Failed to load Light Surface v2 manifest from ${i}`)}async function uc(i,e,t){let n=vr(),s=n?gr(n,t.greenFile):null,r=n?gr(n,t.deltaNFile):null;if((!s||!r)&&!yi)try{let[a,o]=await Promise.all([s?Promise.resolve(null):fetch(`${i}/${t.greenFile}`,{cache:"default"}),r?Promise.resolve(null):fetch(`${i}/${t.deltaNFile}`,{cache:"default"})]);a&&a.ok?s=await a.arrayBuffer():a&&!a.ok&&(yi=!0),o&&o.ok?r=await o.arrayBuffer():o&&!o.ok&&(yi=!0)}catch{yi=!0}if(!s||!r){await hc(`${i}/scenario-${e}.js`);let a=vr();a&&(s||(s=gr(a,t.greenFile)),r||(r=gr(a,t.deltaNFile)))}if(!s||!r)throw new Error(`Failed to resolve binary payloads for scenario ${t.id}`);return{greenBuf:s,dnBuf:r}}var Io=class{constructor(e="assets/light-surface/baked"){this.manifest=null;this.manifestPromise=null;this.blankBasis=null;this.source=null;this.scenarioCache=new Map;this.inFlight=new Map;this.baseUrl=e.replace(/\/+$/,"")}getSource(){return this.source}getManifest(){return this.manifest}async loadManifest(){if(this.manifest)return this.manifest;if(this.manifestPromise)return this.manifestPromise;this.manifestPromise=(async()=>{let{manifest:e,source:t}=await Ru(this.baseUrl);return this.manifest=e,this.source=t,e})();try{return await this.manifestPromise}catch(e){throw this.manifestPromise=null,e}}getBlankBasis(e){if(this.blankBasis)return this.blankBasis;let t=e??this.manifest?.physics;if(!t)throw new Error("Cannot compute blank-slab basis before manifest is loaded");return this.blankBasis=xr(t),this.blankBasis}getCachedScenario(e){let t=this.manifest;if(!t||t.scenarios.length===0)return;let n=t.scenarios.length,s=(e%n+n)%n;return this.scenarioCache.get(s)}async loadScenario(e){let t=await this.loadManifest(),n=t.scenarios.length;if(n===0)throw new Error("Light Surface manifest contains no scenarios");let s=(e%n+n)%n,r=this.scenarioCache.get(s);if(r)return r;let a=this.inFlight.get(s);if(a)return a;let o=t.scenarios[s],{nx:l,nz:c}=t.physics,h=(async()=>{let{greenBuf:d,dnBuf:f}=await uc(this.baseUrl,s,o),{greenRe:p,greenIm:g,greenHalfRaw:v}=lc(d,l,c,o.greenFile),m=cc(f,o,l,c),u={meta:o,nx:l,nz:c,greenRe:p,greenIm:g,greenHalfRaw:v,deltaNNorm:m};return this.scenarioCache.set(s,u),u})();this.inFlight.set(s,h);try{return await h}finally{this.inFlight.delete(s)}}async preloadAll(){let e=await this.loadManifest();return Promise.all(e.scenarios.map((t,n)=>this.loadScenario(n)))}};async function Po(i="assets/light-surface/baked"){return new Io(i).loadManifest()}async function Lo(i,e,t="assets/light-surface/baked"){let n=t.replace(/\/+$/,""),s=i.scenarios.length,r=(e%s+s)%s,a=i.scenarios[r],{nx:o,nz:l}=i.physics,{greenBuf:c,dnBuf:h}=await uc(n,r,a),{greenRe:d,greenIm:f,greenHalfRaw:p}=lc(c,o,l,a.greenFile),g=cc(h,a,o,l);return{meta:a,nx:o,nz:l,greenRe:d,greenIm:f,greenHalfRaw:p,deltaNNorm:g}}function yr(i,e){let t=i*e,n=new Array(8),s=new Array(8);for(let r=0;r<8;r++)n[r]=new Float64Array(8),s[r]=new Float64Array(8);return{nx:i,nz:e,t0Rgba:new Float32Array(t*4),t1Rgba:new Float32Array(t*4),coherentPowers:new Float64Array(8),incoherentPowers:new Float64Array(8),digitalRefPowers:new Float64Array(8),softmaxProbs:new Float64Array(8),phasorsRe:n,phasorsIm:s,iRow:new Float64Array(i),jxRow:new Float64Array(i),vRow:new Float64Array(i)}}function _i(i,e,t){return i<e?e:i>t?t:i}function Uo(i,e,t,n,s,r,a,o){let l=i.nx,c=i.nz,h=l*c,d=o&&o.nx===l&&o.nz===c?o:yr(l,c),f=_i(a,0,1),p=f>=.5,g=p?i.greenRe:e.greenRe,v=p?i.greenIm:e.greenIm,m=i.deltaNNorm,{t0Rgba:u,t1Rgba:E,coherentPowers:M,incoherentPowers:y,digitalRefPowers:L,softmaxProbs:P,phasorsRe:A,phasorsIm:I,iRow:S,jxRow:x,vRow:R}=d,k=new Float64Array(8),b=[],N=[],X=[],O=0;for(let G=0;G<8;G++){let ae=_i(r[G]??0,0,1),le=s[G]??0,ye=ae*le;k[G]=ye,ae>.05&&O++,Math.abs(ye)>1e-8&&G<g.length&&G<v.length&&(b.push(ye),N.push(g[G]),X.push(v[G]))}let q=b.length;if(q===0)u.fill(0);else if(q===1){let G=b[0],ae=N[0],le=X[0];for(let ye=0;ye<h;ye++){let Ve=G*ae[ye],ze=G*le[ye],ge=Ve*Ve+ze*ze,Ne=ye<<2;u[Ne]=Ve,u[Ne+1]=ze,u[Ne+2]=ge,u[Ne+3]=Math.sqrt(ge)}}else if(q===8){let G=b[0],ae=N[0],le=X[0],ye=b[1],Ve=N[1],ze=X[1],ge=b[2],Ne=N[2],Ke=X[2],dt=b[3],xt=N[3],yt=X[3],qt=b[4],hn=N[4],pi=X[4],un=b[5],mi=N[5],En=X[5],Kn=b[6],gi=N[6],Ms=X[6],vi=b[7],Vi=N[7],ht=X[7];for(let ft=0;ft<h;ft++){let Jn=G*ae[ft],T=G*le[ft],w=Jn*Jn+T*T,U=ye*Ve[ft],D=ye*ze[ft],F=U*U+D*D,Y=ge*Ne[ft],ne=ge*Ke[ft],fe=Y*Y+ne*ne,_e=dt*xt[ft],Be=dt*yt[ft],He=_e*_e+Be*Be,Ue=qt*hn[ft],$e=qt*pi[ft],Qe=Ue*Ue+$e*$e,gt=un*mi[ft],ut=un*En[ft],et=gt*gt+ut*ut,Oe=Kn*gi[ft],bt=Kn*Ms[ft],it=Oe*Oe+bt*bt,Vt=vi*Vi[ft],Tn=vi*ht[ft],Dt=Vt*Vt+Tn*Tn,wn=ft<<2;u[wn]=Jn+U+Y+_e+Ue+gt+Oe+Vt,u[wn+1]=T+D+ne+Be+$e+ut+bt+Tn,u[wn+2]=w+F+fe+He+Qe+et+it+Dt,u[wn+3]=Math.sqrt(w)+Math.sqrt(F)+Math.sqrt(fe)+Math.sqrt(He)+Math.sqrt(Qe)+Math.sqrt(et)+Math.sqrt(it)+Math.sqrt(Dt)}}else{let G=b[0],ae=N[0],le=X[0];for(let ye=0;ye<h;ye++){let Ve=G*ae[ye],ze=G*le[ye],ge=Ve*Ve+ze*ze,Ne=ye<<2;u[Ne]=Ve,u[Ne+1]=ze,u[Ne+2]=ge,u[Ne+3]=Math.sqrt(ge)}for(let ye=1;ye<q;ye++){let Ve=b[ye],ze=N[ye],ge=X[ye];for(let Ne=0;Ne<h;Ne++){let Ke=Ve*ze[Ne],dt=Ve*ge[Ne],xt=Ke*Ke+dt*dt,yt=Ne<<2;u[yt]+=Ke,u[yt+1]+=dt,u[yt+2]+=xt,u[yt+3]+=Math.sqrt(xt)}}}let H=2/l,$=1/Math.max(1,c-1),ue=t.kDiff/H,me=2*ue,Me=.5*H,Z=.5/H,ee=1/H,he=1/(t.deltaPsi>1e-12?t.deltaPsi:t.modeSigma*Math.sqrt(Math.PI)/6),Fe=.001*Math.max(n.refs.iRef,1e-9),Ie=0,Pe=0;for(let G=0;G<c;G++){let ae=G*l,le=ae<<2;for(let ge=0;ge<l;ge++){let Ne=le+(ge<<2),Ke=u[Ne],dt=u[Ne+1];S[ge]=Ke*Ke+dt*dt}{let ge=u[le],Ne=u[le+1],Ke=u[le+4],dt=u[le+5];x[0]=me*(ge*(dt-Ne)-Ne*(Ke-ge))}for(let ge=1;ge<l-1;ge++){let Ne=le+(ge<<2),Ke=u[Ne],dt=u[Ne+1],xt=u[Ne+4]-u[Ne-4],yt=u[Ne+5]-u[Ne-3];x[ge]=ue*(Ke*yt-dt*xt)}{let ge=le+(l-1<<2),Ne=u[ge],Ke=u[ge+1],dt=u[ge-4],xt=u[ge-3];x[l-1]=me*(Ne*(Ke-xt)-Ke*(Ne-dt))}let ye=l>1?x[1]:x[0];G===0?Ie=0:Ie-=.5*$*(ye+Pe),Pe=ye;for(let ge=0;ge<l;ge++)R[ge]=x[ge]/(S[ge]+Fe);let Ve=l>1?Me*(S[0]+S[1]):0,ze=Ie-Ve;for(let ge=0;ge<l;ge++){ge>0&&(ze+=Me*(S[ge-1]+S[ge]));let Ne;ge===0?Ne=-(R[1]-R[0])*ee:ge===l-1?Ne=-(R[l-1]-R[l-2])*ee:Ne=-(R[ge+1]-R[ge-1])*Z;let Ke=le+(ge<<2);E[Ke]=ze*he,E[Ke+1]=R[ge],E[Ke+2]=Ne,E[Ke+3]=f*m[ae+ge]}}let Xe=(c-1)*l*4,ke=0,B=0;for(let G=0;G<l;G++){let ae=Xe+(G<<2),le=u[ae],ye=u[ae+1],Ve=le*le+ye*ye,ze=u[ae+2];ke+=Math.abs(Ve-ze),B+=ze}let rt=B>1e-12?ke/B:0,K=p?n.opticalMatrixRe:n.blankMatrixRe,re=p?n.opticalMatrixIm:n.blankMatrixIm,se=n.weightMatrix;for(let G=0;G<8;G++){let ae=K[G],le=re[G],ye=se[G],Ve=A[G],ze=I[G],ge=0,Ne=0,Ke=0,dt=0;for(let xt=0;xt<8;xt++){let yt=k[xt],qt=yt*(ae[xt]??0),hn=yt*(le[xt]??0);Ve[xt]=qt,ze[xt]=hn,ge+=qt,Ne+=hn,Ke+=qt*qt+hn*hn,dt+=yt*(ye[xt]??0)}M[G]=ge*ge+Ne*Ne,y[G]=Ke,L[G]=dt*dt}let de=0;for(let G=1;G<8;G++)M[G]>M[de]&&(de=G);let ie=de===0?1:0,C=-1/0,_=!1;for(let G=0;G<8;G++){if(G===de)continue;let ae=y[G],le=M[G];if(ae<=1e-12)continue;let ye=le/ae;if(ye<.85){_=!0;let ze=Math.max(0,ae-le)/(ye+.08);ze>C&&(C=ze,ie=G)}}if(!_){let G=1/0;for(let ae=0;ae<8;ae++)ae!==de&&M[ae]<G&&(G=M[ae],ie=ae)}let W=M[de]/Math.max(y[de],1e-9),J=Math.max(n.refs.pRef,1e-9),j=4,Q=-1/0;for(let G=0;G<8;G++){let ae=M[G]/J*j;ae>Q&&(Q=ae)}let Se=0;for(let G=0;G<8;G++){let ae=Math.exp(M[G]/J*j-Q);P[G]=ae,Se+=ae}let ve=Se>1e-18?1/Se:1/8;for(let G=0;G<8;G++)P[G]*=ve;let Ae=0,qe=0,pe=0;for(let G=0;G<8;G++){let ae=M[G],le=L[G];Ae+=ae*le,qe+=ae*ae,pe+=le*le}let Re=Math.sqrt(qe*pe),Le=Re>1e-18?_i(Ae/Re,0,1):0,De=t.channelX[de]??0,Te=1.5*t.modeSigma,Ge=_i(De-Te,-1,1),We=_i(De+Te,-1,1),nt=G=>{let ae=_i((G+1)/H-.5,0,l-1),le=Math.floor(ae),ye=Math.min(l-1,le+1),Ve=ae-le,ze=E[Xe+(le<<2)],ge=E[Xe+(ye<<2)];return ze+(ge-ze)*Ve},z=nt(Ge),xe=nt(We),te=z<=xe?[z,xe]:[xe,z];return{nx:l,nz:c,t0Rgba:u,t1Rgba:E,coherentPowers:M,incoherentPowers:y,digitalRefPowers:L,softmaxProbs:P,phasorsRe:A,phasorsIm:I,activeSlitCount:O,winnerIndex:de,cancelledIndex:ie,winnerCoherentGain:W,relocatedFractionM:rt,cosineVsDigital:Le,winnerCatchmentPsi:te}}function _r(i,e=24){let{nx:t,nz:n,t0Rgba:s,t1Rgba:r,winnerCatchmentPsi:a}=i,o=Math.max(1,Math.round(e)),l=r[0],h=r[t-1<<2]-l;if(h<=1e-6||t<2||n<2)return[];let d=1/t,f=1/(n-1),p=a[0],g=a[1],v=new Float64Array(o),m=new Array(o);for(let u=0;u<o;u++){let E=l+(u+.5)/o*h;v[u]=E,m[u]={psiNorm:E,inWinnerCatchment:E>=p&&E<=g,u:new Float32Array(n),v:new Float32Array(n),intensity:new Float32Array(n),kappa:new Float32Array(n)}}for(let u=0;u<n;u++){let E=u*f,M=u*t*4,y=0;for(let L=0;L<o;L++){let P=v[L],A=m[L];A.v[u]=E;let I=r[M],S=r[M+(t-1<<2)];if(P<=I){A.u[u]=.5*d,A.intensity[u]=0,A.kappa[u]=r[M+2];continue}if(P>=S){A.u[u]=(t-.5)*d,A.intensity[u]=0,A.kappa[u]=r[M+(t-1<<2)+2];continue}for(;y<t-2&&r[M+(y+1<<2)]<P;)y++;let x=M+(y<<2),R=x+4,k=r[x],N=r[R]-k,X=N>1e-12?_i((P-k)/N,0,1):0;A.u[u]=(y+X+.5)*d;let O=s[x]*s[x]+s[x+1]*s[x+1],q=s[R]*s[R]+s[R+1]*s[R+1];A.intensity[u]=O+(q-O)*X;let H=r[x+2],$=r[R+2];A.kappa[u]=H+($-H)*X}}return m}var Bc=0,gl=1,Oc=2;var vl=1,Hc=2,Un=3,Xn=0,Wt=1,Ut=2,$n=0,wi=1,gn=2,xl=3,yl=4,kc=5,ai=100,zc=101,Vc=102,Gc=103,Wc=104,Xc=200,qc=201,Yc=202,$c=203,Zr=204,Kr=205,Zc=206,Kc=207,Jc=208,jc=209,Qc=210,eh=211,th=212,nh=213,ih=214,Aa=0,Ca=1,Ra=2,Ai=3,Ia=4,Pa=5,La=6,Ua=7,_l=0,sh=1,rh=2,bn=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,dh=7;var Ml=300,Ui=301,Di=302,Da=303,Na=304,rr=306,Jr=1e3,Sn=1001,jr=1002,Lt=1003,fh=1004;var ar=1005;var Zt=1006,Fa=1007;var ui=1008;var Dn=1009,Sl=1010,bl=1011,ds=1012,Ba=1013,di=1014,cn=1015,vn=1016,Oa=1017,Ha=1018,fs=1020,El=35902,Tl=1021,wl=1022,Jt=1023,Al=1024,Cl=1025,rs=1026,ps=1027,Rl=1028,ka=1029,Il=1030,za=1031;var Va=1033,or=33776,lr=33777,cr=33778,hr=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,$a=37492,Za=37496,Ka=37808,Ja=37809,ja=37810,Qa=37811,eo=37812,to=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,lo=37820,co=37821,ur=36492,ho=36494,uo=36495,Pl=36283,fo=36284,po=36285,mo=36286;var Ps=2300,Qr=2301,Yr=2302,al=2400,ol=2401,ll=2402;var ph=3200,mh=3201;var gh=0,vh=1,Zn="",nn="srgb",Ci="srgb-linear",Ls="linear",ot="srgb";var Ti=7680;var cl=519,xh=512,yh=513,_h=514,Ll=515,Mh=516,Sh=517,bh=518,Eh=519,hl=35044,Ni=35048;var Ul="300 es",Cn=2e3,Us=2001;var qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $r=Math.PI/180,ea=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Iu(i,e){return(i%e+e)%e}function Do(i,e,t){return(1-t)*i+t*e}function Ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],E=s[1],M=s[4],y=s[7],L=s[2],P=s[5],A=s[8];return r[0]=a*v+o*E+l*L,r[3]=a*m+o*M+l*P,r[6]=a*u+o*y+l*A,r[1]=c*v+h*E+d*L,r[4]=c*m+h*M+d*P,r[7]=c*u+h*y+d*A,r[2]=f*v+p*E+g*L,r[5]=f*m+p*M+g*P,r[8]=f*u+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},No=new Ye;function Dl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=Ds("canvas");return i.style.display="block",i}var dc={};function dr(i){i in dc||(dc[i]=!0,console.warn(i))}function wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ah(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ch(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var fc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Ls:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:e,whitePoint:n,transfer:Ls,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var st=Pu();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=Ds("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lu=0,as=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uu=0,Kt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Zt,a=ui,o=Jt,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ms(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Ml;Kt.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(p+1)/2,L=(u+1)/2,P=(h+f)/4,A=(d+v)/4,I=(g+m)/4;return M>y&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=A/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=I/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=I/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends qn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new as(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-o,u=l*f+c*p+h*g+d*v,E=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let L=Math.sqrt(M),P=Math.atan2(L,u*E);m=Math.sin(m*P)/L,o=Math.sin(o*P)/L}let y=o*E;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,d=d*m+v*y,m===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new V,mc=new Yn,oi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),Sr.subVectors(this.max,bs),qi.subVectors(e.a,bs),Yi.subVectors(e.b,bs),$i.subVectors(e.c,bs),ei.subVectors(Yi,qi),ti.subVectors($i,Yi),Mi.subVectors(qi,$i);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Mi.z,Mi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Mi.z,0,-Mi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Mi.y,Mi.x,0];return!Oo(t,qi,Yi,$i,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,qi,Yi,$i,Sr))?!1:(br.crossVectors(ei,ti),t=[br.x,br.y,br.z],Oo(t,qi,Yi,$i,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},On=[new V,new V,new V,new V,new V,new V,new V,new V],yn=new V,Mr=new oi,qi=new V,Yi=new V,$i=new V,ei=new V,ti=new V,Mi=new V,bs=new V,Sr=new V,br=new V,Si=new V;function Oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Du=new oi,Es=new V,Ho=new V,Ri=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Du.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ho)),this.expandByPoint(Es.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new V,ko=new V,Er=new V,ni=new V,zo=new V,Tr=new V,Vo=new V,Fs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=ni.dot(this.direction),l=-ni.dot(Er),c=ni.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ko).addScaledVector(Er,f),p}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){zo.subVectors(t,e),Tr.subVectors(n,e),Vo.crossVectors(zo,Tr);let a=this.direction.dot(Vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let l=o*this.direction.dot(Tr.crossVectors(ni,Tr));if(l<0)return null;let c=o*this.direction.dot(zo.cross(ni));if(c<0||l+c>a)return null;let h=-o*ni.dot(Vo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nu,e,Fu)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ii.crossVectors(n,en),ii.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ii.crossVectors(n,en)),ii.normalize(),wr.crossVectors(en,ii),s[0]=ii.x,s[4]=wr.x,s[8]=en.x,s[1]=ii.y,s[5]=wr.y,s[9]=en.y,s[2]=ii.z,s[6]=wr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],E=n[3],M=n[7],y=n[11],L=n[15],P=s[0],A=s[4],I=s[8],S=s[12],x=s[1],R=s[5],k=s[9],b=s[13],N=s[2],X=s[6],O=s[10],q=s[14],H=s[3],$=s[7],oe=s[11],ue=s[15];return r[0]=a*P+o*x+l*N+c*H,r[4]=a*A+o*R+l*X+c*$,r[8]=a*I+o*k+l*O+c*oe,r[12]=a*S+o*b+l*q+c*ue,r[1]=h*P+d*x+f*N+p*H,r[5]=h*A+d*R+f*X+p*$,r[9]=h*I+d*k+f*O+p*oe,r[13]=h*S+d*b+f*q+p*ue,r[2]=g*P+v*x+m*N+u*H,r[6]=g*A+v*R+m*X+u*$,r[10]=g*I+v*k+m*O+u*oe,r[14]=g*S+v*b+m*q+u*ue,r[3]=E*P+M*x+y*N+L*H,r[7]=E*A+M*R+y*X+L*$,r[11]=E*I+M*k+y*O+L*oe,r[15]=E*S+M*b+y*q+L*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],E=d*m*c-v*f*c+v*l*p-o*m*p-d*l*u+o*f*u,M=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,y=h*v*c-g*d*c+g*o*p-a*v*p-h*o*u+a*d*u,L=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,P=t*E+n*M+s*y+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=E*A,e[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*A,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*u+n*l*u)*A,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*A,e[4]=M*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*A,e[8]=y*A,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*u-t*d*u)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*A,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*A,e[12]=L*A,e[13]=(h*v*s-g*d*s+g*n*f-t*v*f-h*n*m+t*d*m)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*A,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,m=a*d,u=o*d,E=l*c,M=l*h,y=l*d,L=n.x,P=n.y,A=n.z;return s[0]=(1-(v+u))*L,s[1]=(p+y)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(p-y)*P,s[5]=(1-(f+u))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(g+M)*A,s[9]=(m-E)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);let c=1/r,h=1/a,d=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Cn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===Cn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Us)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===Cn)g=(a+r)*d,v=-2*d;else if(o===Us)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new V,_n=new Mt,Nu=new V(0,0,0),Fu=new V(1,1,1),ii=new V,wr=new V,en=new V,gc=new Mt,vc=new Yn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bu=0,xc=new V,Ki=new Yn,kn=new Mt,Ar=new V,Ts=new V,Ou=new V,Hu=new Yn,yc=new V(1,0,0),_c=new V(0,1,0),Mc=new V(0,0,1),Sc={type:"added"},ku={type:"removed"},Ji={type:"childadded",child:null},Go={type:"childremoved",child:null},sn=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new In,n=new Yn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ye}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(yc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ts,Ar,this.up):kn.lookAt(Ar,Ts,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(kn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ku),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Hu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new V(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new V,zn=new V,Wo=new V,Vn=new V,ji=new V,Qi=new V,bc=new V,Xo=new V,qo=new V,Yo=new V,$o=new St,Zo=new St,Ko=new St,Gn=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),zn.subVectors(n,t),Wo.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(zn),l=Mn.dot(Wo),c=zn.dot(zn),h=zn.dot(Wo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $o.setScalar(0),Zo.setScalar(0),Ko.setScalar(0),$o.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),Ko.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Ko,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),zn.subVectors(e,t),Mn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Mn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),Qi.subVectors(r,n),Xo.subVectors(e,n);let l=ji.dot(Xo),c=Qi.dot(Xo);if(l<=0&&c<=0)return t.copy(n);qo.subVectors(e,s);let h=ji.dot(qo),d=Qi.dot(qo);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ji,a);Yo.subVectors(e,r);let p=ji.dot(Yo),g=Qi.dot(Yo);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qi,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return bc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(bc,o);let u=1/(m+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(ji,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Iu(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jo(a,r,e+1/3),this.g=Jo(a,r,e),this.b=Jo(a,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.fromWorkingColorSpace(Bt.copy(this),e),Math.round(je(Bt.r*255,0,255))*65536+Math.round(je(Bt.g*255,0,255))*256+Math.round(je(Bt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=nn){st.fromWorkingColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Cr);let n=Do(si.h,Cr.h,t),s=Do(si.s,Cr.s,t),r=Do(si.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Je;Je.NAMES=Rh;var zu=0,li=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=wi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zr,this.blendDst=Kr,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new V,Rr=new we,Vu=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}};var Os=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gu=0,pn=new Mt,jo=new sn,es=new V,tn=new oi,ws=new oi,Rt=new V,mt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dl(e)?Hs:Os)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(tn.min,ws.min),tn.expandByPoint(Rt),Rt.addVectors(tn.max,ws.max),tn.expandByPoint(Rt)):(tn.expandByPoint(ws.min),tn.expandByPoint(ws.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rt.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Rt.add(es)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new V,l[I]=new V;let c=new V,h=new V,d=new V,f=new we,p=new we,g=new we,v=new V,m=new V;function u(I,S,x){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[I].add(v),o[S].add(v),o[x].add(v),l[I].add(m),l[S].add(m),l[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,S=E.length;I<S;++I){let x=E[I],R=x.start,k=x.count;for(let b=R,N=R+k;b<N;b+=3)u(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let M=new V,y=new V,L=new V,P=new V;function A(I){L.fromBufferAttribute(s,I),P.copy(L);let S=o[I];M.copy(S),M.sub(L.multiplyScalar(L.dot(S))).normalize(),y.crossVectors(P,S);let R=y.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,R)}for(let I=0,S=E.length;I<S;++I){let x=E[I],R=x.start,k=x.count;for(let b=R,N=R+k;b<N;b+=3)A(e.getX(b+0)),A(e.getX(b+1)),A(e.getX(b+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new tt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=new Mt,bi=new Fs,Ir=new Ri,Tc=new V,Pr=new V,Lr=new V,Ur=new V,Qo=new V,Dr=new V,wc=new V,Nr=new V,at=class extends sn{constructor(e=new mt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Qo.fromBufferAttribute(d,e),a?Dr.addScaledVector(Qo,h):Dr.addScaledVector(Qo.sub(t),h))}t.add(Dr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Ir.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Ir,Tc)===null||bi.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(Ec.copy(r).invert(),bi.copy(e.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,L=M;y<L;y+=3){let P=o.getX(y),A=o.getX(y+1),I=o.getX(y+2);s=Fr(this,u,e,n,c,h,d,P,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let E=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Fr(this,a,e,n,c,h,d,E,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,L=M;y<L;y+=3){let P=y,A=y+1,I=y+2;s=Fr(this,u,e,n,c,h,d,P,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let E=m,M=m+1,y=m+2;s=Fr(this,a,e,n,c,h,d,E,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wu(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Xn,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Pr),i.getVertexPosition(l,Lr),i.getVertexPosition(c,Ur);let h=Wu(i,e,t,n,Pr,Lr,Ur,wc);if(h){let d=new V;Gn.getBarycoord(wc,Pr,Lr,Ur,d),s&&(h.uv=Gn.getInterpolatedAttribute(s,o,l,c,d,new we)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,o,l,c,d,new we)),a&&(h.normal=Gn.getInterpolatedAttribute(a,o,l,c,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};Gn.getNormal(Pr,Lr,Ur,f.normal),h.face=f,h.barycoord=d}return h}var rn=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function g(v,m,u,E,M,y,L,P,A,I,S){let x=y/A,R=L/I,k=y/2,b=L/2,N=P/2,X=A+1,O=I+1,q=0,H=0,$=new V;for(let oe=0;oe<O;oe++){let ue=oe*R-b;for(let me=0;me<X;me++){let Me=me*x-k;$[v]=Me*E,$[m]=ue*M,$[u]=N,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[u]=P>0?1:-1,h.push($.x,$.y,$.z),d.push(me/A),d.push(1-oe/I),q+=1}}for(let oe=0;oe<I;oe++)for(let ue=0;ue<A;ue++){let me=f+ue+X*oe,Me=f+ue+X*(oe+1),Z=f+(ue+1)+X*(oe+1),ee=f+(ue+1)+X*oe;l.push(me,Me,ee),l.push(Me,Z,ee),H+=6}o.addGroup(p,H,S),p+=H,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Fi(i[t]);for(let s in n)e[s]=n[s]}return e}function Xu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Ih={clone:Fi,merge:kt},qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Xu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ks=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new V,Ac=new we,Cc=new we,Ot=class extends ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Cc),t.subVectors(Cc,Ac)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ts=-90,ns=1,sa=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ts,ns,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ts,ns,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ts,ns,e,t);a.layers=this.layers,this.add(a);let o=new Ot(ts,ns,e,t);o.layers=this.layers,this.add(o);let l=new Ot(ts,ns,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zs=class extends Kt{constructor(e=[],t=Ui,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:$n});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Zt),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$u={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ws=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=new V,Zu=new V,Ku=new Ye,An=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(Zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ku.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Ri,Br=new V,Xs=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],E=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,m-p,y-u).normalize(),n[1].setComponents(l+r,f+c,m+p,y+u).normalize(),n[2].setComponents(l+a,f+h,m+g,y+E).normalize(),n[3].setComponents(l-a,f-h,m-g,y-E).normalize(),n[4].setComponents(l-o,f-d,m-v,y-M).normalize(),t===Cn)n[5].setComponents(l+o,f+d,m+v,y+M).normalize();else if(t===Us)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pn=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},aa=new V,oa=new V,Rc=new Mt,As=new Fs,Or=new Ri,tl=new V,Ic=new V,Ln=class extends sn{constructor(e=new mt,t=new Pn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)aa.fromBufferAttribute(t,s-1),oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=aa.distanceTo(oa);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;Rc.copy(s).invert(),As.copy(e.ray).applyMatrix4(Rc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=h.getX(v),E=h.getX(v+1),M=Hr(this,e,As,l,u,E,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),u=Hr(this,e,As,l,v,m,g-1);u&&t.push(u)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=Hr(this,e,As,l,v,v+1,v);u&&t.push(u)}if(this.isLineLoop){let v=Hr(this,e,As,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hr(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),oa.fromBufferAttribute(o,r),t.distanceSqToSegment(aa,oa,tl,Ic)>n)return;tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);if(!(c<e.near||c>e.far))return{distance:c,point:Ic.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pc=new V,Lc=new V,mn=class extends Ln{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pc.fromBufferAttribute(t,s),Lc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pc.distanceTo(Lc);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qs=class extends Ln{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Ys=class extends Kt{constructor(e,t,n=di,s,r,a,o=Lt,l=Lt,c,h=rs){if(h!==rs&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new Mt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends an{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends ls{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var kr=new V,nl=new Fl,il=new Fl,sl=new Fl,ca=class extends an{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(kr.subVectors(s[0],s[1]).add(s[0]),c=kr);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),nl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),il.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),sl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),il.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),sl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(nl.calc(l),il.calc(l),sl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Ju(i,e){let t=1-i;return t*t*e}function ju(i,e){return 2*(1-i)*i*e}function Qu(i,e){return i*i*e}function Rs(i,e,t,n){return Ju(i,e)+ju(i,t)+Qu(i,n)}function ed(i,e){let t=1-i;return t*t*t*e}function td(i,e){let t=1-i;return 3*t*t*i*e}function nd(i,e){return 3*(1-i)*i*i*e}function id(i,e){return i*i*i*e}function Is(i,e,t,n,s){return ed(i,e)+td(i,t)+nd(i,n)+id(i,s)}var $s=class extends an{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends an{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y),Is(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends an{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends an{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends an{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rs(e,s.x,r.x,a.x),Rs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends an{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rs(e,s.x,r.x,a.x),Rs(e,s.y,r.y,a.y),Rs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uc(o,l.x,c.x,h.x,d.x),Uc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:ca,CubicBezierCurve:$s,CubicBezierCurve3:ha,EllipseCurve:ls,LineCurve:Zs,LineCurve3:ua,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:da,SplineCurve:Js}),fa=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this}},js=class extends fa{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ks(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new $s(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Js(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ls(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var cs=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,v=[],m=n/2,u=0;E(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(p,2));function E(){let y=new V,L=new V,P=0,A=(t-e)/n;for(let I=0;I<=r;I++){let S=[],x=I/r,R=x*(t-e)+e;for(let k=0;k<=s;k++){let b=k/s,N=b*l+o,X=Math.sin(N),O=Math.cos(N);L.x=R*X,L.y=-x*n+m,L.z=R*O,d.push(L.x,L.y,L.z),y.set(X,A,O).normalize(),f.push(y.x,y.y,y.z),p.push(b,1-x),S.push(g++)}v.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let x=v[S][I],R=v[S+1][I],k=v[S+1][I+1],b=v[S][I+1];(e>0||S!==0)&&(h.push(x,R,b),P+=3),(t>0||S!==r-1)&&(h.push(R,k,b),P+=3)}c.addGroup(u,P,0),u+=P}function M(y){let L=g,P=new we,A=new V,I=0,S=y===!0?e:t,x=y===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;let R=g;for(let k=0;k<=s;k++){let N=k/s*l+o,X=Math.cos(N),O=Math.sin(N);A.x=S*O,A.y=m*x,A.z=S*X,d.push(A.x,A.y,A.z),f.push(0,x,0),P.x=X*.5+.5,P.y=O*.5*x+.5,p.push(P.x,P.y),g++}for(let k=0;k<s;k++){let b=L+k,N=R+k;y===!0?h.push(N,N+1,b):h.push(N+1,N,b),I+=3}c.addGroup(u,I,y===!0?1:2),u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zr=new V,Vr=new V,rl=new V,Gr=new Gn,Ii=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos($r*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:m,c:u}=Gr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),u.fromBufferAttribute(o,c[2]),Gr.getNormal(rl),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){let M=(E+1)%3,y=d[E],L=d[M],P=Gr[h[E]],A=Gr[h[M]],I=`${y}_${L}`,S=`${L}_${y}`;S in f&&f[S]?(rl.dot(f[S].normal)<=r&&(p.push(P.x,P.y,P.z),p.push(A.x,A.y,A.z)),f[S]=null):I in f||(f[I]={index0:c[E],index1:c[M],normal:rl.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];zr.fromBufferAttribute(o,v),Vr.fromBufferAttribute(o,m),p.push(zr.x,zr.y,zr.z),p.push(Vr.x,Vr.y,Vr.z)}this.setAttribute("position",new Et(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},hs=class extends js{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new js().fromJSON(s))}return this}};function sd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ph(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cd(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Qs(r,a,t,o,l,c,0),a}function Ph(i,e,t,n,s){let r;if(s===_d(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Dc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Dc(a/n|0,i[a],i[a+1],r);return r&&us(r,r.next)&&(tr(r),r=r.next),r}function Pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||_t(t.prev,t,t.next)===0)){if(tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&pd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ad(i,n,s,r):rd(i)){e.push(l.i,i.i,c.i),tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=od(Pi(i),e),Qs(i,e,t,n,s,r,2)):a===2&&ld(i,e,t,n,s,r):Qs(Pi(i),e,t,n,s,r,1);break}}}function rd(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Cs(s,o,r,l,a,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ad(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),u=dl(p,g,e,t,n),E=dl(v,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=u&&y&&y.z<=E;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Cs(o,h,l,d,c,f,M.x,M.y)&&_t(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Cs(o,h,l,d,c,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=u;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Cs(o,h,l,d,c,f,M.x,M.y)&&_t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Cs(o,h,l,d,c,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function od(i,e){let t=i;do{let n=t.prev,s=t.next.next;!us(n,s)&&Uh(n,t,t.next,s)&&er(n,s)&&er(s,n)&&(e.push(n.i,t.i,s.i),tr(t),tr(t.next),t=i=s),t=t.next}while(t!==i);return Pi(t)}function ld(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vd(a,o)){let l=Dh(a,o);a=Pi(a,a.next),l=Pi(l,l.next),Qs(a,e,t,n,s,r,0),Qs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ph(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gd(c))}s.sort(hd);for(let r=0;r<s.length;r++)t=ud(s[r],t);return t}function hd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ud(i,e){let t=dd(i,e);if(!t)return e;let n=Dh(t,i);return Pi(n,n.next),Pi(t,t.next)}function dd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);er(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&fd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function fd(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function pd(i,e,t,n){let s=i;do s.z===0&&(s.z=dl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,md(s)}function md(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Cs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Lh(i,e,t,n,s,r,a,o)}function vd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xd(i,e)&&(er(i,e)&&er(e,i)&&yd(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||us(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function Uh(i,e,t,n){let s=Xr(_t(i,e,t)),r=Xr(_t(i,e,n)),a=Xr(_t(t,n,i)),o=Xr(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&Wr(i,t,e)||r===0&&Wr(i,n,e)||a===0&&Wr(t,i,n)||o===0&&Wr(t,e,n))}function Wr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xr(i){return i>0?1:i<0?-1:0}function xd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function er(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function yd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dh(i,e){let t=fl(i.i,i.x,i.y),n=fl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dc(i,e,t,n){let s=fl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _d(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pl=class{static triangulate(e,t,n=2){return sd(e,t,n)}},ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nc(e),Fc(n,e);let a=e.length;t.forEach(Nc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Fc(n,t[l]);let o=pl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nr=class i extends mt{constructor(e=new hs([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Md,M,y=!1,L,P,A,I;u&&(M=u.getSpacedPoints(h),y=!0,f=!1,L=u.computeFrenetFrames(h,!1),P=new V,A=new V,I=new V),f||(m=0,p=0,g=0,v=0);let S=o.extractPoints(c),x=S.shape,R=S.holes;if(!ss.isClockWise(x)){x=x.reverse();for(let K=0,re=R.length;K<re;K++){let se=R[K];ss.isClockWise(se)&&(R[K]=se.reverse())}}function b(K){let se=10000000000000001e-36,de=K[0];for(let ie=1;ie<=K.length;ie++){let C=ie%K.length,_=K[C],W=_.x-de.x,J=_.y-de.y,j=W*W+J*J,Q=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(de.x),Math.abs(de.y)),Se=se*Q*Q;if(j<=Se){K.splice(C,1),ie--;continue}de=_}}b(x),R.forEach(b);let N=R.length,X=x;for(let K=0;K<N;K++){let re=R[K];x=x.concat(re)}function O(K,re,se){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(re,se)}let q=x.length;function H(K,re,se){let de,ie,C,_=K.x-re.x,W=K.y-re.y,J=se.x-K.x,j=se.y-K.y,Q=_*_+W*W,Se=_*j-W*J;if(Math.abs(Se)>Number.EPSILON){let ve=Math.sqrt(Q),Ae=Math.sqrt(J*J+j*j),qe=re.x-W/ve,pe=re.y+_/ve,Re=se.x-j/Ae,Le=se.y+J/Ae,De=((Re-qe)*j-(Le-pe)*J)/(_*j-W*J);de=qe+_*De-K.x,ie=pe+W*De-K.y;let Te=de*de+ie*ie;if(Te<=2)return new we(de,ie);C=Math.sqrt(Te/2)}else{let ve=!1;_>Number.EPSILON?J>Number.EPSILON&&(ve=!0):_<-Number.EPSILON?J<-Number.EPSILON&&(ve=!0):Math.sign(W)===Math.sign(j)&&(ve=!0),ve?(de=-W,ie=_,C=Math.sqrt(Q)):(de=_,ie=W,C=Math.sqrt(Q/2))}return new we(de/C,ie/C)}let $=[];for(let K=0,re=X.length,se=re-1,de=K+1;K<re;K++,se++,de++)se===re&&(se=0),de===re&&(de=0),$[K]=H(X[K],X[se],X[de]);let oe=[],ue,me=$.concat();for(let K=0,re=N;K<re;K++){let se=R[K];ue=[];for(let de=0,ie=se.length,C=ie-1,_=de+1;de<ie;de++,C++,_++)C===ie&&(C=0),_===ie&&(_=0),ue[de]=H(se[de],se[C],se[_]);oe.push(ue),me=me.concat(ue)}let Me=[],Z=[];for(let K=0;K<m;K++){let re=K/m,se=p*Math.cos(re*Math.PI/2),de=g*Math.sin(re*Math.PI/2)+v;for(let ie=0,C=X.length;ie<C;ie++){let _=O(X[ie],$[ie],de);Pe(_.x,_.y,-se),re==0&&Me.push(_)}for(let ie=0,C=N;ie<C;ie++){let _=R[ie];ue=oe[ie];let W=[];for(let J=0,j=_.length;J<j;J++){let Q=O(_[J],ue[J],de);Pe(Q.x,Q.y,-se),re==0&&W.push(Q)}re==0&&Z.push(W)}}let ee=ss.triangulateShape(Me,Z),ce=ee.length,he=g+v;for(let K=0;K<q;K++){let re=f?O(x[K],me[K],he):x[K];y?(A.copy(L.normals[0]).multiplyScalar(re.x),P.copy(L.binormals[0]).multiplyScalar(re.y),I.copy(M[0]).add(A).add(P),Pe(I.x,I.y,I.z)):Pe(re.x,re.y,0)}for(let K=1;K<=h;K++)for(let re=0;re<q;re++){let se=f?O(x[re],me[re],he):x[re];y?(A.copy(L.normals[K]).multiplyScalar(se.x),P.copy(L.binormals[K]).multiplyScalar(se.y),I.copy(M[K]).add(A).add(P),Pe(I.x,I.y,I.z)):Pe(se.x,se.y,d/h*K)}for(let K=m-1;K>=0;K--){let re=K/m,se=p*Math.cos(re*Math.PI/2),de=g*Math.sin(re*Math.PI/2)+v;for(let ie=0,C=X.length;ie<C;ie++){let _=O(X[ie],$[ie],de);Pe(_.x,_.y,d+se)}for(let ie=0,C=R.length;ie<C;ie++){let _=R[ie];ue=oe[ie];for(let W=0,J=_.length;W<J;W++){let j=O(_[W],ue[W],de);y?Pe(j.x,j.y+M[h-1].y,M[h-1].x+se):Pe(j.x,j.y,d+se)}}}Ce(),Fe();function Ce(){let K=s.length/3;if(f){let re=0,se=q*re;for(let de=0;de<ce;de++){let ie=ee[de];Xe(ie[2]+se,ie[1]+se,ie[0]+se)}re=h+m*2,se=q*re;for(let de=0;de<ce;de++){let ie=ee[de];Xe(ie[0]+se,ie[1]+se,ie[2]+se)}}else{for(let re=0;re<ce;re++){let se=ee[re];Xe(se[2],se[1],se[0])}for(let re=0;re<ce;re++){let se=ee[re];Xe(se[0]+q*h,se[1]+q*h,se[2]+q*h)}}n.addGroup(K,s.length/3-K,0)}function Fe(){let K=s.length/3,re=0;Ie(X,re),re+=X.length;for(let se=0,de=R.length;se<de;se++){let ie=R[se];Ie(ie,re),re+=ie.length}n.addGroup(K,s.length/3-K,1)}function Ie(K,re){let se=K.length;for(;--se>=0;){let de=se,ie=se-1;ie<0&&(ie=K.length-1);for(let C=0,_=h+m*2;C<_;C++){let W=q*C,J=q*(C+1),j=re+de+W,Q=re+ie+W,Se=re+ie+J,ve=re+de+J;ke(j,Q,Se,ve)}}}function Pe(K,re,se){l.push(K),l.push(re),l.push(se)}function Xe(K,re,se){B(K),B(re),B(se);let de=s.length/3,ie=E.generateTopUV(n,s,de-3,de-2,de-1);rt(ie[0]),rt(ie[1]),rt(ie[2])}function ke(K,re,se,de){B(K),B(re),B(de),B(re),B(se),B(de);let ie=s.length/3,C=E.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);rt(C[0]),rt(C[1]),rt(C[3]),rt(C[1]),rt(C[2]),rt(C[3])}function B(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function rt(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new i(n,e.options)}},Md={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,a),new we(o,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-d),new we(f,1-g),new we(v,1-u)]:[new we(o,1-l),new we(h,1-d),new we(p,1-g),new we(m,1-u)]}};function Sd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var on=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let E=u*f-a;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-E,0),v.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){let M=E+c*u,y=E+c*(u+1),L=E+1+c*(u+1),P=E+1+c*u;p.push(M,y,P),p.push(y,L,P)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new V,f=new V,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let E=[],M=u/n,y=0;u===0&&a===0?y=.5/t:u===n&&l===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let P=L/t;d.x=-e*Math.cos(s+P*r)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(s+P*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(P+y,1-M),E.push(c++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<t;E++){let M=h[u][E+1],y=h[u][E],L=h[u+1][E],P=h[u+1][E+1];(u!==0||a>0)&&p.push(M,y,P),(u!==n-1||l<Math.PI)&&p.push(y,L,P)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pa=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=e,o=2*t-n;break;case ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,l=2*n-t;break;case ll:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,u=-f*m+2*f*v-f*g,E=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let L=0;L!==o;++L)r[L]=u*a[h+L]+E*a[c+L]+M*a[l+L]+y*a[d+L];return r}},va=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},xa=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Yr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Qr;var ci=class extends ln{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Ps;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var _a=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="number";var Ma=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},sr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends ln{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Ps;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="vector";var ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Nh=new ba,Ea=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wa=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Bl="\\[\\]\\.:\\/",Ed=new RegExp("["+Bl+"]","g"),Ol="[^"+Bl+"]",Td="[^"+Bl.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",Ol),Ad=/(WCOD+)?/.source.replace("WCOD",Td),Cd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),Rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),Id=new RegExp("^"+wd+Ad+Cd+Rd+"$"),Pd=["material","materials","bones","map"],ml=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(e){let t=Id.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=ml;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B0=new Float32Array(1);function Hl(i,e,t,n){let s=Ld(n);switch(t){case Tl:return i*e;case Al:return i*e;case Cl:return i*e*2;case Rl:return i*e/s.components*s.byteLength;case ka:return i*e/s.components*s.byteLength;case Il:return i*e*2/s.components*s.byteLength;case za:return i*e*2/s.components*s.byteLength;case wl:return i*e*3/s.components*s.byteLength;case Jt:return i*e*4/s.components*s.byteLength;case Va:return i*e*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case Xa:return Math.max(i,8)*Math.max(e,8)/2;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ur:case ho:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case po:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(i){switch(i){case Dn:case Sl:return{byteLength:1,components:1};case ds:case bl:case vn:return{byteLength:2,components:1};case Oa:case Ha:return{byteLength:2,components:4};case di:case Ba:case cn:return{byteLength:4,components:1};case El:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function ru(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Zd=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rf=`#define PI 3.141592653589793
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
} // validated`,af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,of=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Nd,alphahash_pars_fragment:Fd,alphamap_fragment:Bd,alphamap_pars_fragment:Od,alphatest_fragment:Hd,alphatest_pars_fragment:kd,aomap_fragment:zd,aomap_pars_fragment:Vd,batching_pars_vertex:Gd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:qd,bsdfs:Yd,iridescence_fragment:$d,bumpmap_pars_fragment:Zd,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:jd,clipping_planes_vertex:Qd,color_fragment:ef,color_pars_fragment:tf,color_pars_vertex:nf,color_vertex:sf,common:rf,cube_uv_reflection_fragment:af,defaultnormal_vertex:of,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:vf,envmap_physical_pars_fragment:Cf,envmap_vertex:xf,fog_vertex:yf,fog_pars_vertex:_f,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Tf,lights_lambert_pars_fragment:wf,lights_pars_begin:Af,lights_toon_fragment:Rf,lights_toon_pars_fragment:If,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Uf,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Ff,lights_fragment_end:Bf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:zf,map_fragment:Vf,map_pars_fragment:Gf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:$f,morphcolor_vertex:Zf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Jf,morphtarget_vertex:jf,normal_fragment_begin:Qf,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:xp,shadowmap_vertex:yp,shadowmask_pars_fragment:_p,skinbase_vertex:Mp,skinning_pars_vertex:Sp,skinning_vertex:bp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:wp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Cp,transmission_fragment:Rp,transmission_pars_fragment:Ip,uv_pars_fragment:Pp,uv_pars_vertex:Lp,uv_vertex:Up,worldpos_vertex:Dp,background_vert:Np,background_frag:Fp,backgroundCube_vert:Bp,backgroundCube_frag:Op,cube_vert:Hp,cube_frag:kp,depth_vert:zp,depth_frag:Vp,distanceRGBA_vert:Gp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:$p,meshbasic_vert:Zp,meshbasic_frag:Kp,meshlambert_vert:Jp,meshlambert_frag:jp,meshmatcap_vert:Qp,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Nn={basic:{uniforms:kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:kt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:kt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:kt([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:kt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:kt([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:kt([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:kt([be.common,be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:kt([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Nn.physical={uniforms:kt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var go={r:0,b:0,g:0},Bi=new In,mm=new Mt;function gm(i,e,t,n,s,r,a){let o=new Je(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,L=g(M);L===null?u(o,l):L&&L.isColor&&(u(L,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let L=g(y);L&&(L.isCubeTexture||L.mapping===rr)?(h===void 0&&(h=new at(new rn(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Fi(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bi.copy(y.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(Bi)),h.material.toneMapped=st.getTransfer(L.colorSpace)!==ot,(d!==L||f!==L.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=L,f=L.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new at(new on(2,2),new lt({name:"BackgroundMaterial",uniforms:Fi(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(L.colorSpace)!==ot,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||f!==L.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=L,f=L.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,y){M.getRGB(go,Nl(i)),n.buffers.color.setClear(go.r,go.g,go.b,y,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:v,addToRenderList:m,dispose:E}}function vm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(x,R,k,b,N){let X=!1,O=d(b,k,R);r!==O&&(r=O,c(r.object)),X=p(x,b,k,N),X&&g(x,b,k,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(x,R,k,b),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,R,k){let b=k.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let X=N[R.id];X===void 0&&(X={},N[R.id]=X);let O=X[b];return O===void 0&&(O=f(l()),X[b]=O),O}function f(x){let R=[],k=[],b=[];for(let N=0;N<t;N++)R[N]=0,k[N]=0,b[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:b,object:x,attributes:{},index:null}}function p(x,R,k,b){let N=r.attributes,X=R.attributes,O=0,q=k.getAttributes();for(let H in q)if(q[H].location>=0){let oe=N[H],ue=X[H];if(ue===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;O++}return r.attributesNum!==O||r.index!==b}function g(x,R,k,b){let N={},X=R.attributes,O=0,q=k.getAttributes();for(let H in q)if(q[H].location>=0){let oe=X[H];oe===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),N[H]=ue,O++}r.attributes=N,r.attributesNum=O,r.index=b}function v(){let x=r.newAttributes;for(let R=0,k=x.length;R<k;R++)x[R]=0}function m(x){u(x,0)}function u(x,R){let k=r.newAttributes,b=r.enabledAttributes,N=r.attributeDivisors;k[x]=1,b[x]===0&&(i.enableVertexAttribArray(x),b[x]=1),N[x]!==R&&(i.vertexAttribDivisor(x,R),N[x]=R)}function E(){let x=r.newAttributes,R=r.enabledAttributes;for(let k=0,b=R.length;k<b;k++)R[k]!==x[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function M(x,R,k,b,N,X,O){O===!0?i.vertexAttribIPointer(x,R,k,N,X):i.vertexAttribPointer(x,R,k,b,N,X)}function y(x,R,k,b){v();let N=b.attributes,X=k.getAttributes(),O=R.defaultAttributeValues;for(let q in X){let H=X[q];if(H.location>=0){let $=N[q];if($===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){let oe=$.normalized,ue=$.itemSize,me=e.get($);if(me===void 0)continue;let Me=me.buffer,Z=me.type,ee=me.bytesPerElement,ce=Z===i.INT||Z===i.UNSIGNED_INT||$.gpuType===Ba;if($.isInterleavedBufferAttribute){let he=$.data,Ce=he.stride,Fe=$.offset;if(he.isInstancedInterleavedBuffer){for(let Ie=0;Ie<H.locationSize;Ie++)u(H.location+Ie,he.meshPerAttribute);x.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)m(H.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Ie=0;Ie<H.locationSize;Ie++)M(H.location+Ie,ue/H.locationSize,Z,oe,Ce*ee,(Fe+ue/H.locationSize*Ie)*ee,ce)}else{if($.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)u(H.location+he,$.meshPerAttribute);x.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<H.locationSize;he++)m(H.location+he);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let he=0;he<H.locationSize;he++)M(H.location+he,ue/H.locationSize,Z,oe,ue*ee,ue/H.locationSize*he*ee,ce)}}else if(O!==void 0){let oe=O[q];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(H.location,oe);break;case 3:i.vertexAttrib3fv(H.location,oe);break;case 4:i.vertexAttrib4fv(H.location,oe);break;default:i.vertexAttrib1fv(H.location,oe)}}}}E()}function L(){I();for(let x in n){let R=n[x];for(let k in R){let b=R[k];for(let N in b)h(b[N].object),delete b[N];delete R[k]}delete n[x]}}function P(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let k in R){let b=R[k];for(let N in b)h(b[N].object),delete b[N];delete R[k]}delete n[x.id]}function A(x){for(let R in n){let k=n[R];if(k[x.id]===void 0)continue;let b=k[x.id];for(let N in b)h(b[N].object),delete b[N];delete k[x.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function xm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Jt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==cn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:P}}function _m(i){let e=this,t=null,n=0,s=!1,r=!1,a=new An,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,M=E*4,y=u.clippingState||null;l.value=y,y=h(g,f,M,p);for(let L=0;L!==M;++L)y[L]=t[L];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=p+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=p;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Mm(i){let e=new WeakMap;function t(a,o){return o===Da?a.mapping=Ui:o===Na&&(a.mapping=Di),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Da||o===Na)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ra(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vs=4,Fh=[.125,.215,.35,.446,.526,.582],ki=20,kl=new Ta,Bh=new Je,zl=null,Vl=0,Gl=0,Wl=!1,Hi=(1+Math.sqrt(5))/2,gs=1/Hi,Oh=[new V(-Hi,gs,0),new V(Hi,gs,0),new V(-gs,0,Hi),new V(gs,0,Hi),new V(0,Hi,-gs),new V(0,Hi,gs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Sm=new V,yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sm}=r;zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,Vl,Gl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:vn,format:Jt,colorSpace:Ci,depthBuffer:!1},s=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Em(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,n,s,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Bh),d.toneMapping=bn,d.autoClear=!1;let g=new Ht({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),v=new at(new rn,g),m=!1,u=e.background;u?u.isColor&&(g.color.copy(u),e.background=null,m=!0):(g.color.copy(Bh),m=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):M===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let y=this._cubeSize;vo(s,M*y,E>2?y:0,y,y),d.setRenderTarget(s),m&&d.render(v,l),d.render(e,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ui||e.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;vo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Oh[(s-r-1)%Oh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let u=[],E=0;for(let A=0;A<ki;++A){let I=A/v,S=Math.exp(-I*I/2);u.push(S),A===0?E+=S:A<m&&(E+=2*S)}for(let A=0;A<u.length;A++)u[A]=u[A]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],L=3*y*(s>M-vs?s-M+vs:0),P=4*(this._cubeSize-y);vo(t,L,P,3*y,2*y),l.setRenderTarget(t),l.render(d,kl)}};function bm(i){let e=[],t=[],n=[],s=i,r=i-vs+1+Fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-vs?l=Fh[a-i+vs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,E=new Float32Array(v*g*p),M=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let P=0;P<p;P++){let A=P%3*2/3-1,I=P>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];E.set(S,v*g*P),M.set(f,m*g*P);let x=[P,P,P,P,P,P];y.set(x,u*g*P)}let L=new mt;L.setAttribute("position",new tt(E,v)),L.setAttribute("uv",new tt(M,m)),L.setAttribute("faceIndex",new tt(y,u)),e.push(L),s>vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Em(i,e,t){let n=new Float32Array(ki),s=new V(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ec(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function kh(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function zh(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function Tm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Da||l===Na,h=l===Ui||l===Di;if(c||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new yo(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new yo(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function wm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let M=0,y=E.length;M<y;M+=3){let L=E[M+0],P=E[M+1],A=E[M+2];f.push(L,P,P,A,A,L)}}else if(g!==void 0){let E=g.array;v=g.version;for(let M=0,y=E.length/3-1;M<y;M+=3){let L=M+0,P=M+1,A=M+2;f.push(L,P,P,A,A,L)}}else return;let m=new(Dl(f)?Hs:Os)(f,1);m.version=v;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Cm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let E=0;E<g;E++)u+=p[E]*v[E];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Rm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let P=new Float32Array(y*L*4*d),A=new Ns(P,y,L,d);A.type=cn,A.needsUpdate=!0;let I=M*4;for(let x=0;x<d;x++){let R=m[x],k=u[x],b=E[x],N=y*L*4*x;for(let X=0;X<R.count;X++){let O=X*I;p===!0&&(s.fromBufferAttribute(R,X),P[N+O+0]=s.x,P[N+O+1]=s.y,P[N+O+2]=s.z,P[N+O+3]=0),g===!0&&(s.fromBufferAttribute(k,X),P[N+O+4]=s.x,P[N+O+5]=s.y,P[N+O+6]=s.z,P[N+O+7]=0),v===!0&&(s.fromBufferAttribute(b,X),P[N+O+8]=s.x,P[N+O+9]=s.y,P[N+O+10]=s.z,P[N+O+11]=b.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new we(y,L)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var au=new Kt,Vh=new Ys(1,1),ou=new Ns,lu=new ia,cu=new zs,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mo(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Ct(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),Ct(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Ct(t,n)}}function Hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function Gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vh.compareFunction=Ll,r=Vh):r=au,t.setTexture2D(e||r,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lu,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cu,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ou,s)}function Jm(i){switch(i){case 5126:return Lm;case 35664:return Um;case 35665:return Dm;case 35666:return Nm;case 35674:return Fm;case 35675:return Bm;case 35676:return Om;case 5124:case 35670:return Hm;case 35667:case 35671:return km;case 35668:case 35672:return zm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Km}}function jm(i,e){i.uniform1fv(this.addr,e)}function Qm(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function eg(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function tg(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function ng(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ig(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sg(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rg(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function og(i,e){i.uniform3iv(this.addr,e)}function lg(i,e){i.uniform4iv(this.addr,e)}function cg(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function ug(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function fg(i,e,t){let n=this.cache,s=e.length,r=Mo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||au,r[a])}function pg(i,e,t){let n=this.cache,s=e.length,r=Mo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lu,r[a])}function mg(i,e,t){let n=this.cache,s=e.length,r=Mo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cu,r[a])}function gg(i,e,t){let n=this.cache,s=e.length,r=Mo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ou,r[a])}function vg(i){switch(i){case 5126:return jm;case 35664:return Qm;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jm(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function $h(i,e){i.seq.push(e),i.map[e.id]=e}function xg(i,e,t){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),a=Xl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$h(t,c===void 0?new ql(o,i,e):new Yl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new $l(o),$h(t,d)),t=d}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yg=37297,_g=0;function Mg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Kh=new Ye;function Sg(i){st._getMatrix(Kh,st.workingColorSpace,i);let e=`mat3( ${Kh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ls:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mg(i.getShaderSource(e),a)}else return s}function bg(i,e){let t=Sg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Eg(i,e){let t;switch(e){case ah:t="Linear";break;case oh:t="Reinhard";break;case lh:t="Cineon";break;case ch:t="ACESFilmic";break;case uh:t="AgX";break;case dh:t="Neutral";break;case hh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xo=new V;function Tg(){st.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fr(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(Rg,Pg)}var Ig=new Map;function Pg(i,e){let t=Ze[e];if(t===void 0){let n=Ig.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(Lg,Ug)}function Ug(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Dg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function Ng(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Di:e="ENVMAP_TYPE_CUBE";break;case rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function Bg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case sh:e="ENVMAP_BLENDING_MIX";break;case rh:e="ENVMAP_BLENDING_ADD";break}return e}function Og(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dg(t),c=Ng(t),h=Fg(t),d=Bg(t),f=Og(t),p=wg(t),g=Ag(r),v=s.createProgram(),m,u,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fr).join(`
`),u.length>0&&(u+=`
`)):(m=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),u=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==bn?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,bg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),a=Zl(a),a=jh(a,t),a=Qh(a,t),o=Zl(o),o=jh(o,t),o=Qh(o,t),a=eu(a),o=eu(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=E+m+a,y=E+u+o,L=Zh(s,s.VERTEX_SHADER,M),P=Zh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,L),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),b=s.getShaderInfoLog(L).trim(),N=s.getShaderInfoLog(P).trim(),X=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,P);else{let q=Jh(s,L,"vertex"),H=Jh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(b===""||N==="")&&(O=!1);O&&(R.diagnostics={runnable:X,programLog:k,vertexShader:{log:b,prefix:m},fragmentShader:{log:N,prefix:u}})}s.deleteShader(L),s.deleteShader(P),I=new xs(s,v),S=Cg(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,yg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_g++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=P,this}var kg=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=kg++,this.code=e,this.usedTimes=0}};function zg(i,e,t,n,s,r,a){let o=new Bs,l=new Kl,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,k,b){let N=k.fog,X=b.geometry,O=S.isMeshStandardMaterial?k.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),H=q&&q.mapping===rr?q.image.height:null,$=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ue=oe!==void 0?oe.length:0,me=0;X.morphAttributes.position!==void 0&&(me=1),X.morphAttributes.normal!==void 0&&(me=2),X.morphAttributes.color!==void 0&&(me=3);let Me,Z,ee,ce;if($){let ge=Nn[$];Me=ge.vertexShader,Z=ge.fragmentShader}else Me=S.vertexShader,Z=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),ce=l.getFragmentShaderID(S);let he=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Fe=b.isInstancedMesh===!0,Ie=b.isBatchedMesh===!0,Pe=!!S.map,Xe=!!S.matcap,ke=!!q,B=!!S.aoMap,rt=!!S.lightMap,K=!!S.bumpMap,re=!!S.normalMap,se=!!S.displacementMap,de=!!S.emissiveMap,ie=!!S.metalnessMap,C=!!S.roughnessMap,_=S.anisotropy>0,W=S.clearcoat>0,J=S.dispersion>0,j=S.iridescence>0,Q=S.sheen>0,Se=S.transmission>0,ve=_&&!!S.anisotropyMap,Ae=W&&!!S.clearcoatMap,qe=W&&!!S.clearcoatNormalMap,pe=W&&!!S.clearcoatRoughnessMap,Re=j&&!!S.iridescenceMap,Le=j&&!!S.iridescenceThicknessMap,De=Q&&!!S.sheenColorMap,Te=Q&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,We=!!S.specularColorMap,nt=!!S.specularIntensityMap,z=Se&&!!S.transmissionMap,xe=Se&&!!S.thicknessMap,te=!!S.gradientMap,G=!!S.alphaMap,ae=S.alphaTest>0,le=!!S.alphaHash,ye=!!S.extensions,Ve=bn;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let ze={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Me,fragmentShader:Z,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&b._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&b.instanceColor!==null,instancingMorph:Fe&&b.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ci,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:Xe,envMap:ke,envMapMode:ke&&q.mapping,envMapCubeUVHeight:H,aoMap:B,lightMap:rt,bumpMap:K,normalMap:re,displacementMap:f&&se,emissiveMap:de,normalMapObjectSpace:re&&S.normalMapType===vh,normalMapTangentSpace:re&&S.normalMapType===gh,metalnessMap:ie,roughnessMap:C,anisotropy:_,anisotropyMap:ve,clearcoat:W,clearcoatMap:Ae,clearcoatNormalMap:qe,clearcoatRoughnessMap:pe,dispersion:J,iridescence:j,iridescenceMap:Re,iridescenceThicknessMap:Le,sheen:Q,sheenColorMap:De,sheenRoughnessMap:Te,specularMap:Ge,specularColorMap:We,specularIntensityMap:nt,transmission:Se,transmissionMap:z,thicknessMap:xe,gradientMap:te,opaque:S.transparent===!1&&S.blending===wi&&S.alphaToCoverage===!1,alphaMap:G,alphaTest:ae,alphaHash:le,combine:S.combine,mapUv:Pe&&v(S.map.channel),aoMapUv:B&&v(S.aoMap.channel),lightMapUv:rt&&v(S.lightMap.channel),bumpMapUv:K&&v(S.bumpMap.channel),normalMapUv:re&&v(S.normalMap.channel),displacementMapUv:se&&v(S.displacementMap.channel),emissiveMapUv:de&&v(S.emissiveMap.channel),metalnessMapUv:ie&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:ve&&v(S.anisotropyMap.channel),clearcoatMapUv:Ae&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(S.sheenRoughnessMap.channel),specularMapUv:Ge&&v(S.specularMap.channel),specularColorMapUv:We&&v(S.specularColorMap.channel),specularIntensityMapUv:nt&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:xe&&v(S.thicknessMap.channel),alphaMapUv:G&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(re||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!X.attributes.uv&&(Pe||G),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:b.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:me,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ut,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function u(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(E(x,S),M(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function E(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function M(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let x=g[S.type],R;if(x){let k=Nn[x];R=Ih.clone(k.uniforms)}else R=S.uniforms;return R}function L(S,x){let R;for(let k=0,b=h.length;k<b;k++){let N=h[k];if(N.cacheKey===x){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Hg(i,x,S,r),h.push(R)),R}function P(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:L,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:I}}function Vg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,g,v,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),e++,u}function o(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||Gg),n.length>1&&n.sort(f||nu),s.length>1&&s.sort(f||nu)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Wg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Je};break;case"SpotLight":t={position:new V,direction:new V,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yg=0;function $g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zg(i){let e=new Xg,t=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Mt,a=new Mt;function o(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,E=0,M=0,y=0,L=0,P=0,A=0;c.sort($g);for(let S=0,x=c.length;S<x;S++){let R=c[S],k=R.color,b=R.intensity,N=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*b,d+=k.g*b,f+=k.b*b;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],b);A++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,H=t.get(R);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=O,p++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(k).multiplyScalar(b),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;let q=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,q.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=X,y++}v++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(k).multiplyScalar(b),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let q=R.shadow,H=t.get(R);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=O,g++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(b),O.groundColor.copy(R.groundColor).multiplyScalar(b),n.hemi[u]=O,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==u||I.numDirectionalShadows!==E||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=u,I.numDirectionalShadows=E,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=A,n.version=Yg++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,E=c.length;u<E;u++){let M=c[u];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function su(i){let e=new Zg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new su(i),e.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`;function Qg(i,e,t){let n=new Xs,s=new we,r=new we,a=new St,o=new pa({depthPacking:mh}),l=new ma,c={},h=t.maxTextureSize,d={[Xn]:Wt,[Wt]:Xn,[Ut]:Ut},f=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Jg,fragmentShader:jg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vl;let u=this.type;this.render=function(P,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending($n),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let b=u!==Un&&this.type===Un,N=u===Un&&this.type!==Un;for(let X=0,O=P.length;X<O;X++){let q=P[X],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();if(s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y)),H.map===null||b===!0||N===!0){let ue=this.type!==Un?{minFilter:Lt,magFilter:Lt}:{};H.map!==null&&H.map.dispose(),H.map=new Rn(s.x,s.y,ue),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let oe=H.getViewportCount();for(let ue=0;ue<oe;ue++){let me=H.getViewport(ue);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),k.viewport(a),H.updateMatrices(q,ue),n=H.getFrustum(),y(A,I,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Un&&E(H,I),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function E(P,A){let I=e.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,v,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(A,null,I,p,v,null)}function M(P,A,I,S){let x=null,R=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)x=R;else if(x=I.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=x.uuid,b=A.uuid,N=c[k];N===void 0&&(N={},c[k]=N);let X=N[b];X===void 0&&(X=x.clone(),N[b]=X,A.addEventListener("dispose",L)),x=X}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Un?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=i.properties.get(x);k.light=I}return x}function y(P,A,I,S,x){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===Un)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let b=e.update(P),N=P.material;if(Array.isArray(N)){let X=b.groups;for(let O=0,q=X.length;O<q;O++){let H=X[O],$=N[H.materialIndex];if($&&$.visible){let oe=M(P,$,S,x);P.onBeforeShadow(i,P,A,I,b,oe,H),i.renderBufferDirect(I,null,b,oe,P,H),P.onAfterShadow(i,P,A,I,b,oe,H)}}}else if(N.visible){let X=M(P,N,S,x);P.onBeforeShadow(i,P,A,I,b,X,null),i.renderBufferDirect(I,null,b,X,P,null),P.onAfterShadow(i,P,A,I,b,X,null)}}let k=P.children;for(let b=0,N=k.length;b<N;b++)y(k[b],A,I,S,x)}function L(P){P.target.removeEventListener("dispose",L);for(let I in c){let S=c[I],x=P.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var e0={[Aa]:Ca,[Ra]:La,[Ia]:Ua,[Ai]:Pa,[Ca]:Aa,[La]:Ra,[Ua]:Ia,[Pa]:Ai};function t0(i,e){function t(){let z=!1,xe=new St,te=null,G=new St(0,0,0,0);return{setMask:function(ae){te!==ae&&!z&&(i.colorMask(ae,ae,ae,ae),te=ae)},setLocked:function(ae){z=ae},setClear:function(ae,le,ye,Ve,ze){ze===!0&&(ae*=Ve,le*=Ve,ye*=Ve),xe.set(ae,le,ye,Ve),G.equals(xe)===!1&&(i.clearColor(ae,le,ye,Ve),G.copy(xe))},reset:function(){z=!1,te=null,G.set(-1,0,0,0)}}}function n(){let z=!1,xe=!1,te=null,G=null,ae=null;return{setReversed:function(le){if(xe!==le){let ye=e.get("EXT_clip_control");le?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),xe=le;let Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return xe},setTest:function(le){le?he(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(le){te!==le&&!z&&(i.depthMask(le),te=le)},setFunc:function(le){if(xe&&(le=e0[le]),G!==le){switch(le){case Aa:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}G=le}},setLocked:function(le){z=le},setClear:function(le){ae!==le&&(xe&&(le=1-le),i.clearDepth(le),ae=le)},reset:function(){z=!1,te=null,G=null,ae=null,xe=!1}}}function s(){let z=!1,xe=null,te=null,G=null,ae=null,le=null,ye=null,Ve=null,ze=null;return{setTest:function(ge){z||(ge?he(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ge){xe!==ge&&!z&&(i.stencilMask(ge),xe=ge)},setFunc:function(ge,Ne,Ke){(te!==ge||G!==Ne||ae!==Ke)&&(i.stencilFunc(ge,Ne,Ke),te=ge,G=Ne,ae=Ke)},setOp:function(ge,Ne,Ke){(le!==ge||ye!==Ne||Ve!==Ke)&&(i.stencilOp(ge,Ne,Ke),le=ge,ye=Ne,Ve=Ke)},setLocked:function(ge){z=ge},setClear:function(ge){ze!==ge&&(i.clearStencil(ge),ze=ge)},reset:function(){z=!1,xe=null,te=null,G=null,ae=null,le=null,ye=null,Ve=null,ze=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,E=null,M=null,y=null,L=null,P=null,A=new Je(0,0,0),I=0,S=!1,x=null,R=null,k=null,b=null,N=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=q>=2);let $=null,oe={},ue=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),Me=new St().fromArray(ue),Z=new St().fromArray(me);function ee(z,xe,te,G){let ae=new Uint8Array(4),le=i.createTexture();i.bindTexture(z,le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<te;ye++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,G,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(xe+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return le}let ce={};ce[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ai),K(!1),re(gl),he(i.CULL_FACE),B($n);function he(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ce(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Fe(z,xe){return d[z]!==xe?(i.bindFramebuffer(z,xe),d[z]=xe,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ie(z,xe){let te=p,G=!1;if(z){te=f.get(xe),te===void 0&&(te=[],f.set(xe,te));let ae=z.textures;if(te.length!==ae.length||te[0]!==i.COLOR_ATTACHMENT0){for(let le=0,ye=ae.length;le<ye;le++)te[le]=i.COLOR_ATTACHMENT0+le;te.length=ae.length,G=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,G=!0);G&&i.drawBuffers(te)}function Pe(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Xe={[ai]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};Xe[Gc]=i.MIN,Xe[Wc]=i.MAX;let ke={[Xc]:i.ZERO,[qc]:i.ONE,[Yc]:i.SRC_COLOR,[Zr]:i.SRC_ALPHA,[Qc]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Zc]:i.DST_ALPHA,[$c]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function B(z,xe,te,G,ae,le,ye,Ve,ze,ge){if(z===$n){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),z!==kc){if(z!==m||ge!==S){if((u!==ai||y!==ai)&&(i.blendEquation(i.FUNC_ADD),u=ai,y=ai),ge)switch(z){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}E=null,M=null,L=null,P=null,A.set(0,0,0),I=0,m=z,S=ge}return}ae=ae||xe,le=le||te,ye=ye||G,(xe!==u||ae!==y)&&(i.blendEquationSeparate(Xe[xe],Xe[ae]),u=xe,y=ae),(te!==E||G!==M||le!==L||ye!==P)&&(i.blendFuncSeparate(ke[te],ke[G],ke[le],ke[ye]),E=te,M=G,L=le,P=ye),(Ve.equals(A)===!1||ze!==I)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ze),A.copy(Ve),I=ze),m=z,S=!1}function rt(z,xe){z.side===Ut?Ce(i.CULL_FACE):he(i.CULL_FACE);let te=z.side===Wt;xe&&(te=!te),K(te),z.blending===wi&&z.transparent===!1?B($n):B(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let G=z.stencilWrite;o.setTest(G),G&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(z){x!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),x=z)}function re(z){z!==Bc?(he(i.CULL_FACE),z!==R&&(z===gl?i.cullFace(i.BACK):z===Oc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),R=z}function se(z){z!==k&&(O&&i.lineWidth(z),k=z)}function de(z,xe,te){z?(he(i.POLYGON_OFFSET_FILL),(b!==xe||N!==te)&&(i.polygonOffset(xe,te),b=xe,N=te)):Ce(i.POLYGON_OFFSET_FILL)}function ie(z){z?he(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+X-1),$!==z&&(i.activeTexture(z),$=z)}function _(z,xe,te){te===void 0&&($===null?te=i.TEXTURE0+X-1:te=$);let G=oe[te];G===void 0&&(G={type:void 0,texture:void 0},oe[te]=G),(G.type!==z||G.texture!==xe)&&($!==te&&(i.activeTexture(te),$=te),i.bindTexture(z,xe||ce[z]),G.type=z,G.texture=xe)}function W(){let z=oe[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qe(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(z){Me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Me.copy(z))}function Te(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Ge(z,xe){let te=c.get(xe);te===void 0&&(te=new WeakMap,c.set(xe,te));let G=te.get(z);G===void 0&&(G=i.getUniformBlockIndex(xe,z.name),te.set(z,G))}function We(z,xe){let G=c.get(xe).get(z);l.get(xe)!==G&&(i.uniformBlockBinding(xe,G,z.__bindingPointIndex),l.set(xe,G))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,oe={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,E=null,M=null,y=null,L=null,P=null,A=new Je(0,0,0),I=0,S=!1,x=null,R=null,k=null,b=null,N=null,Me.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ce,bindFramebuffer:Fe,drawBuffers:Ie,useProgram:Pe,setBlending:B,setMaterial:rt,setFlipSided:K,setCullFace:re,setLineWidth:se,setPolygonOffset:de,setScissorTest:ie,activeTexture:C,bindTexture:_,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:Re,texImage3D:Le,updateUBOMapping:Ge,uniformBlockBinding:We,texStorage2D:qe,texStorage3D:pe,texSubImage2D:Q,texSubImage3D:Se,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ae,scissor:De,viewport:Te,reset:nt}}function n0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return p?new OffscreenCanvas(C,_):Ds("canvas")}function v(C,_,W){let J=1,j=ie(C);if((j.width>W||j.height>W)&&(J=W/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(J*j.width),Se=Math.floor(J*j.height);d===void 0&&(d=g(Q,Se));let ve=_?g(Q,Se):d;return ve.width=Q,ve.height=Se,ve.getContext("2d").drawImage(C,0,0,Q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Q+"x"+Se+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,_,W,J,j=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=_;if(_===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),_===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),_===i.RGBA){let Se=j?Ls:st.getTransfer(J);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Se===ot?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(C,_){let W;return C?_===null||_===di||_===fs?W=i.DEPTH24_STENCIL8:_===cn?W=i.DEPTH32F_STENCIL8:_===ds&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===di||_===fs?W=i.DEPTH_COMPONENT24:_===cn?W=i.DEPTH_COMPONENT32F:_===ds&&(W=i.DEPTH_COMPONENT16),W}function L(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Lt&&C.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function P(C){let _=C.target;_.removeEventListener("dispose",P),I(_),_.isVideoTexture&&h.delete(_)}function A(C){let _=C.target;_.removeEventListener("dispose",A),x(_)}function I(C){let _=n.get(C);if(_.__webglInit===void 0)return;let W=C.source,J=f.get(W);if(J){let j=J[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(C),Object.keys(J).length===0&&f.delete(W)}n.remove(C)}function S(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let W=C.source,J=f.get(W);delete J[_.__cacheKey],a.memory.textures--}function x(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let j=0;j<_.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(_.__webglFramebuffer[J][j]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let W=C.textures;for(let J=0,j=W.length;J<j;J++){let Q=n.get(W[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(W[J])}n.remove(C)}let R=0;function k(){R=0}function b(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function N(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function X(C,_){let W=n.get(C);if(C.isVideoTexture&&se(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,_);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function O(C,_){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function q(C,_){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,_);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function H(C,_){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ee(W,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let $={[Jr]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},oe={[Lt]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ue={[xh]:i.NEVER,[Eh]:i.ALWAYS,[yh]:i.LESS,[Ll]:i.LEQUAL,[_h]:i.EQUAL,[bh]:i.GEQUAL,[Mh]:i.GREATER,[Sh]:i.NOTEQUAL};function me(C,_){if(_.type===cn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===Fa||_.magFilter===ar||_.magFilter===ui||_.minFilter===Zt||_.minFilter===Fa||_.minFilter===ar||_.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Lt||_.minFilter!==ar&&_.minFilter!==ui||_.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Me(C,_){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",P));let J=_.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Q=N(_);if(Q!==C.__cacheKey){j[Q]===void 0&&(j[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[Q].usedTimes++;let Se=j[C.__cacheKey];Se!==void 0&&(j[C.__cacheKey].usedTimes--,Se.usedTimes===0&&S(_)),C.__cacheKey=Q,C.__webglTexture=j[Q].texture}return W}function Z(C,_,W){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let j=Me(C,_),Q=_.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+W);let Se=n.get(Q);if(Q.version!==Se.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let ve=st.getPrimaries(st.workingColorSpace),Ae=_.colorSpace===Zn?null:st.getPrimaries(_.colorSpace),qe=_.colorSpace===Zn||ve===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let pe=v(_.image,!1,s.maxTextureSize);pe=de(_,pe);let Re=r.convert(_.format,_.colorSpace),Le=r.convert(_.type),De=M(_.internalFormat,Re,Le,_.colorSpace,_.isVideoTexture);me(J,_);let Te,Ge=_.mipmaps,We=_.isVideoTexture!==!0,nt=Se.__version===void 0||j===!0,z=Q.dataReady,xe=L(_,pe);if(_.isDepthTexture)De=y(_.format===ps,_.type),nt&&(We?t.texStorage2D(i.TEXTURE_2D,1,De,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,De,pe.width,pe.height,0,Re,Le,null));else if(_.isDataTexture)if(Ge.length>0){We&&nt&&t.texStorage2D(i.TEXTURE_2D,xe,De,Ge[0].width,Ge[0].height);for(let te=0,G=Ge.length;te<G;te++)Te=Ge[te],We?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Te.width,Te.height,Re,Le,Te.data):t.texImage2D(i.TEXTURE_2D,te,De,Te.width,Te.height,0,Re,Le,Te.data);_.generateMipmaps=!1}else We?(nt&&t.texStorage2D(i.TEXTURE_2D,xe,De,pe.width,pe.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Re,Le,pe.data)):t.texImage2D(i.TEXTURE_2D,0,De,pe.width,pe.height,0,Re,Le,pe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){We&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,De,Ge[0].width,Ge[0].height,pe.depth);for(let te=0,G=Ge.length;te<G;te++)if(Te=Ge[te],_.format!==Jt)if(Re!==null)if(We){if(z)if(_.layerUpdates.size>0){let ae=Hl(Te.width,Te.height,_.format,_.type);for(let le of _.layerUpdates){let ye=Te.data.subarray(le*ae/Te.data.BYTES_PER_ELEMENT,(le+1)*ae/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,le,Te.width,Te.height,1,Re,ye)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Te.width,Te.height,pe.depth,Re,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,De,Te.width,Te.height,pe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Te.width,Te.height,pe.depth,Re,Le,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,De,Te.width,Te.height,pe.depth,0,Re,Le,Te.data)}else{We&&nt&&t.texStorage2D(i.TEXTURE_2D,xe,De,Ge[0].width,Ge[0].height);for(let te=0,G=Ge.length;te<G;te++)Te=Ge[te],_.format!==Jt?Re!==null?We?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Te.width,Te.height,Re,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,te,De,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Te.width,Te.height,Re,Le,Te.data):t.texImage2D(i.TEXTURE_2D,te,De,Te.width,Te.height,0,Re,Le,Te.data)}else if(_.isDataArrayTexture)if(We){if(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,De,pe.width,pe.height,pe.depth),z)if(_.layerUpdates.size>0){let te=Hl(pe.width,pe.height,_.format,_.type);for(let G of _.layerUpdates){let ae=pe.data.subarray(G*te/pe.data.BYTES_PER_ELEMENT,(G+1)*te/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,pe.width,pe.height,1,Re,Le,ae)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Re,Le,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,pe.width,pe.height,pe.depth,0,Re,Le,pe.data);else if(_.isData3DTexture)We?(nt&&t.texStorage3D(i.TEXTURE_3D,xe,De,pe.width,pe.height,pe.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Re,Le,pe.data)):t.texImage3D(i.TEXTURE_3D,0,De,pe.width,pe.height,pe.depth,0,Re,Le,pe.data);else if(_.isFramebufferTexture){if(nt)if(We)t.texStorage2D(i.TEXTURE_2D,xe,De,pe.width,pe.height);else{let te=pe.width,G=pe.height;for(let ae=0;ae<xe;ae++)t.texImage2D(i.TEXTURE_2D,ae,De,te,G,0,Re,Le,null),te>>=1,G>>=1}}else if(Ge.length>0){if(We&&nt){let te=ie(Ge[0]);t.texStorage2D(i.TEXTURE_2D,xe,De,te.width,te.height)}for(let te=0,G=Ge.length;te<G;te++)Te=Ge[te],We?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Re,Le,Te):t.texImage2D(i.TEXTURE_2D,te,De,Re,Le,Te);_.generateMipmaps=!1}else if(We){if(nt){let te=ie(pe);t.texStorage2D(i.TEXTURE_2D,xe,De,te.width,te.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Le,pe)}else t.texImage2D(i.TEXTURE_2D,0,De,Re,Le,pe);m(_)&&u(J),Se.__version=Q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ee(C,_,W){if(_.image.length!==6)return;let J=Me(C,_),j=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let Q=n.get(j);if(j.version!==Q.__version||J===!0){t.activeTexture(i.TEXTURE0+W);let Se=st.getPrimaries(st.workingColorSpace),ve=_.colorSpace===Zn?null:st.getPrimaries(_.colorSpace),Ae=_.colorSpace===Zn||Se===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let qe=_.isCompressedTexture||_.image[0].isCompressedTexture,pe=_.image[0]&&_.image[0].isDataTexture,Re=[];for(let G=0;G<6;G++)!qe&&!pe?Re[G]=v(_.image[G],!0,s.maxCubemapSize):Re[G]=pe?_.image[G].image:_.image[G],Re[G]=de(_,Re[G]);let Le=Re[0],De=r.convert(_.format,_.colorSpace),Te=r.convert(_.type),Ge=M(_.internalFormat,De,Te,_.colorSpace),We=_.isVideoTexture!==!0,nt=Q.__version===void 0||J===!0,z=j.dataReady,xe=L(_,Le);me(i.TEXTURE_CUBE_MAP,_);let te;if(qe){We&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ge,Le.width,Le.height);for(let G=0;G<6;G++){te=Re[G].mipmaps;for(let ae=0;ae<te.length;ae++){let le=te[ae];_.format!==Jt?De!==null?We?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae,0,0,le.width,le.height,De,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae,Ge,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae,0,0,le.width,le.height,De,Te,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae,Ge,le.width,le.height,0,De,Te,le.data)}}}else{if(te=_.mipmaps,We&&nt){te.length>0&&xe++;let G=ie(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ge,G.width,G.height)}for(let G=0;G<6;G++)if(pe){We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Re[G].width,Re[G].height,De,Te,Re[G].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,Ge,Re[G].width,Re[G].height,0,De,Te,Re[G].data);for(let ae=0;ae<te.length;ae++){let ye=te[ae].image[G].image;We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae+1,0,0,ye.width,ye.height,De,Te,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae+1,Ge,ye.width,ye.height,0,De,Te,ye.data)}}else{We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,De,Te,Re[G]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,Ge,De,Te,Re[G]);for(let ae=0;ae<te.length;ae++){let le=te[ae];We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae+1,0,0,De,Te,le.image[G]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ae+1,Ge,De,Te,le.image[G])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),Q.__version=j.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ce(C,_,W,J,j,Q){let Se=r.convert(W.format,W.colorSpace),ve=r.convert(W.type),Ae=M(W.internalFormat,Se,ve,W.colorSpace),qe=n.get(_),pe=n.get(W);if(pe.__renderTarget=_,!qe.__hasExternalTextures){let Re=Math.max(1,_.width>>Q),Le=Math.max(1,_.height>>Q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Q,Ae,Re,Le,_.depth,0,Se,ve,null):t.texImage2D(j,Q,Ae,Re,Le,0,Se,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,pe.__webglTexture,0,K(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,pe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let J=_.depthTexture,j=J&&J.isDepthTexture?J.type:null,Q=y(_.stencilBuffer,j),Se=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=K(_);re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Q,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,C)}else{let J=_.textures;for(let j=0;j<J.length;j++){let Q=J[j],Se=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),Ae=M(Q.internalFormat,Se,ve,Q.colorSpace),qe=K(_);W&&re(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ae,_.width,_.height):re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let j=J.__webglTexture,Q=K(_);if(_.depthTexture.format===rs)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(_.depthTexture.format===ps)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Fe(C){let _=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=J}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ce(_.__webglFramebuffer,C)}else if(W){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),he(_.__webglDepthbuffer[J],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),he(_.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,_,W){let J=n.get(C);_!==void 0&&ce(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Fe(C)}function Pe(C){let _=C.texture,W=n.get(C),J=n.get(_);C.addEventListener("dispose",A);let j=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Se=j.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)W.__webglFramebuffer[ve][Ae]=i.createFramebuffer()}else W.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<_.mipmaps.length;ve++)W.__webglFramebuffer[ve]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ve=0,Ae=j.length;ve<Ae;ve++){let qe=n.get(j[ve]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<j.length;ve++){let Ae=j[ve];W.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);let qe=r.convert(Ae.format,Ae.colorSpace),pe=r.convert(Ae.type),Re=M(Ae.internalFormat,qe,pe,Ae.colorSpace,C.isXRRenderTarget===!0),Le=K(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),he(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)ce(W.__webglFramebuffer[ve][Ae],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ae);else ce(W.__webglFramebuffer[ve],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(_)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ve=0,Ae=j.length;ve<Ae;ve++){let qe=j[ve],pe=n.get(qe);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),me(i.TEXTURE_2D,qe),ce(W.__webglFramebuffer,C,qe,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m(qe)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,J.__webglTexture),me(ve,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)ce(W.__webglFramebuffer[Ae],C,_,i.COLOR_ATTACHMENT0,ve,Ae);else ce(W.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,ve,0);m(_)&&u(ve),t.unbindTexture()}C.depthBuffer&&Fe(C)}function Xe(C){let _=C.textures;for(let W=0,J=_.length;W<J;W++){let j=_[W];if(m(j)){let Q=E(C),Se=n.get(j).__webglTexture;t.bindTexture(Q,Se),u(Q),t.unbindTexture()}}}let ke=[],B=[];function rt(C){if(C.samples>0){if(re(C)===!1){let _=C.textures,W=C.width,J=C.height,j=i.COLOR_BUFFER_BIT,Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(C),ve=_.length>1;if(ve)for(let Ae=0;Ae<_.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ae=0;Ae<_.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let qe=n.get(_[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,j,i.NEAREST),l===!0&&(ke.length=0,B.length=0,ke.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ke.push(Q),B.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ae=0;Ae<_.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let qe=n.get(_[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function K(C){return Math.min(s.maxSamples,C.samples)}function re(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function se(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function de(C,_){let W=C.colorSpace,J=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Ci&&W!==Zn&&(st.getTransfer(W)===ot?(J!==Jt||j!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),_}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=b,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Ie,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=re}function i0(i,e){function t(n,s=Zn){let r,a=st.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return i.BYTE;if(n===bl)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===wl)return i.RGB;if(n===Jt)return i.RGBA;if(n===Al)return i.LUMINANCE;if(n===Cl)return i.LUMINANCE_ALPHA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===za)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===$a||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===$a)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Ja||n===ja||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ur||n===ho||n===uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ur)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===fo||n===po||n===mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ur)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:s0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,v=new jl,m=t.getContextAttributes(),u=null,E=null,M=[],y=[],L=new we,P=null,A=new Ot;A.viewport=new St;let I=new Ot;I.viewport=new St;let S=[A,I],x=new wa,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=M[Z];return ee===void 0&&(ee=new os,M[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=M[Z];return ee===void 0&&(ee=new os,M[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=M[Z];return ee===void 0&&(ee=new os,M[Z]=ee),ee.getHandSpace()};function b(Z){let ee=y.indexOf(Z.inputSource);if(ee===-1)return;let ce=M[ee];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||a),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",b),s.removeEventListener("selectstart",b),s.removeEventListener("selectend",b),s.removeEventListener("squeeze",b),s.removeEventListener("squeezestart",b),s.removeEventListener("squeezeend",b),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<M.length;Z++){let ee=y[Z];ee!==null&&(y[Z]=null,M[Z].disconnect(ee))}R=null,k=null,v.reset(),e.setRenderTarget(u),p=null,f=null,d=null,s=null,E=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",b),s.addEventListener("selectstart",b),s.addEventListener("selectend",b),s.addEventListener("squeeze",b),s.addEventListener("squeezestart",b),s.addEventListener("squeezeend",b),s.addEventListener("end",N),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,he=null,Ce=null;m.depth&&(Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?ps:rs,he=m.stencil?fs:di);let Fe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Rn(f.textureWidth,f.textureHeight,{format:Jt,type:Dn,depthTexture:new Ys(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Jt,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Z){for(let ee=0;ee<Z.removed.length;ee++){let ce=Z.removed[ee],he=y.indexOf(ce);he>=0&&(y[he]=null,M[he].disconnect(ce))}for(let ee=0;ee<Z.added.length;ee++){let ce=Z.added[ee],he=y.indexOf(ce);if(he===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=y.length){y.push(ce),he=Fe;break}else if(y[Fe]===null){y[Fe]=ce,he=Fe;break}if(he===-1)break}let Ce=M[he];Ce&&Ce.connect(ce)}}let O=new V,q=new V;function H(Z,ee,ce){O.setFromMatrixPosition(ee.matrixWorld),q.setFromMatrixPosition(ce.matrixWorld);let he=O.distanceTo(q),Ce=ee.projectionMatrix.elements,Fe=ce.projectionMatrix.elements,Ie=Ce[14]/(Ce[10]-1),Pe=Ce[14]/(Ce[10]+1),Xe=(Ce[9]+1)/Ce[5],ke=(Ce[9]-1)/Ce[5],B=(Ce[8]-1)/Ce[0],rt=(Fe[8]+1)/Fe[0],K=Ie*B,re=Ie*rt,se=he/(-B+rt),de=se*-B;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(de),Z.translateZ(se),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let ie=Ie+se,C=Pe+se,_=K-de,W=re+(he-de),J=Xe*Pe/C*ie,j=ke*Pe/C*ie;Z.projectionMatrix.makePerspective(_,W,J,j,ie,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function $(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ee=Z.near,ce=Z.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),x.near=I.near=A.near=ee,x.far=I.far=A.far=ce,(R!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,k=x.far),A.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,x.layers.mask=A.layers.mask|I.layers.mask;let he=Z.parent,Ce=x.cameras;$(x,he);for(let Fe=0;Fe<Ce.length;Fe++)$(Ce[Fe],he);Ce.length===2?H(x,A,I):x.projectionMatrix.copy(A.projectionMatrix),oe(Z,x,he)};function oe(Z,ee,ce){ce===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ea*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ue=null;function me(Z,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let he=!1;ce.length!==x.cameras.length&&(x.cameras.length=0,he=!0);for(let Ie=0;Ie<ce.length;Ie++){let Pe=ce[Ie],Xe=null;if(p!==null)Xe=p.getViewport(Pe);else{let B=d.getViewSubImage(f,Pe);Xe=B.viewport,Ie===0&&(e.setRenderTargetTextures(E,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(E))}let ke=S[Ie];ke===void 0&&(ke=new Ot,ke.layers.enable(Ie),ke.viewport=new St,S[Ie]=ke),ke.matrix.fromArray(Pe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Pe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ie===0&&(x.matrix.copy(ke.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),he===!0&&x.cameras.push(ke)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Ie=d.getDepthInformation(ce[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let ce=0;ce<M.length;ce++){let he=y[ce],Ce=M[ce];he!==null&&Ce!==void 0&&Ce.update(he,ee,c||a)}ue&&ue(Z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Me=new ru;Me.setAnimationLoop(me),this.setAnimationLoop=function(Z){ue=Z},this.dispose=function(){}}},Oi=new In,a0=new Mt;function o0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Nl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,E,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Wt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Wt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=e.get(u),M=E.envMap,y=E.envMapRotation;M&&(m.envMap.value=M,Oi.copy(y),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(Oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,E,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=M*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Wt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let E=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){let y=M.program;n.uniformBlockBinding(E,y)}function c(E,M){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));let L=M.program;n.updateUBOMapping(E,L);let P=e.render.frame;r[E.id]!==P&&(f(E),r[E.id]=P)}function h(E){let M=d();E.__bindingPointIndex=M;let y=i.createBuffer(),L=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let M=s[E.id],y=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,A=y.length;P<A;P++){let I=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,x=I.length;S<x;S++){let R=I[S];if(p(R,P,S,L)===!0){let k=R.__offset,b=Array.isArray(R.value)?R.value:[R.value],N=0;for(let X=0;X<b.length;X++){let O=b[X],q=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,k+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,M,y,L){let P=E.value,A=M+"_"+y;if(L[A]===void 0)return typeof P=="number"||typeof P=="boolean"?L[A]=P:L[A]=P.clone(),!0;{let I=L[A];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return L[A]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(E){let M=E.uniforms,y=0,L=16;for(let A=0,I=M.length;A<I;A++){let S=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,R=S.length;x<R;x++){let k=S[x],b=Array.isArray(k.value)?k.value:[k.value];for(let N=0,X=b.length;N<X;N++){let O=b[N],q=v(O),H=y%L,$=H%q.boundary,oe=H+$;y+=$,oe!==0&&L-oe<q.storage&&(y+=L-oe),k.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=q.storage}}}let P=y%L;return P>0&&(y+=L-P),E.__size=y,E.__cache={},this}function v(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var _o=class{constructor(e={}){let{canvas:t=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,E=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,L=!1;this._outputColorSpace=nn;let P=0,A=0,I=null,S=-1,x=null,R=new St,k=new St,b=null,N=new Je(0),X=0,O=t.width,q=t.height,H=1,$=null,oe=null,ue=new St(0,0,O,q),me=new St(0,0,O,q),Me=!1,Z=new Xs,ee=!1,ce=!1,he=new Mt,Ce=new Mt,Fe=new V,Ie=new St,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ke(){return I===null?H:1}let B=n;function rt(T,w){return t.getContext(T,w)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",G,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",le,!1),B===null){let w="webgl2";if(B=rt(w,T),B===null)throw rt(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let K,re,se,de,ie,C,_,W,J,j,Q,Se,ve,Ae,qe,pe,Re,Le,De,Te,Ge,We,nt,z;function xe(){K=new wm(B),K.init(),We=new i0(B,K),re=new ym(B,K,e,We),se=new t0(B,K),re.reverseDepthBuffer&&f&&se.buffers.depth.setReversed(!0),de=new Rm(B),ie=new Vg,C=new n0(B,K,se,ie,re,We,de),_=new Mm(y),W=new Tm(y),J=new Dd(B),nt=new vm(B,J),j=new Am(B,J,de,nt),Q=new Pm(B,j,J,de),De=new Im(B,re,C),pe=new _m(ie),Se=new zg(y,_,W,K,re,nt,pe),ve=new o0(y,ie),Ae=new Wg,qe=new Kg(K),Le=new gm(y,_,W,se,Q,p,l),Re=new Qg(y,Q,re),z=new l0(B,de,re,se),Te=new xm(B,K,de),Ge=new Cm(B,K,de),de.programs=Se.programs,y.capabilities=re,y.extensions=K,y.properties=ie,y.renderLists=Ae,y.shadowMap=Re,y.state=se,y.info=de}xe();let te=new Ql(y,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=K.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=K.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(O,q,!1))},this.getSize=function(T){return T.set(O,q)},this.setSize=function(T,w,U=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,q=w,t.width=Math.floor(T*H),t.height=Math.floor(w*H),U===!0&&(t.style.width=T+"px",t.style.height=w+"px"),this.setViewport(0,0,T,w)},this.getDrawingBufferSize=function(T){return T.set(O*H,q*H).floor()},this.setDrawingBufferSize=function(T,w,U){O=T,q=w,H=U,t.width=Math.floor(T*U),t.height=Math.floor(w*U),this.setViewport(0,0,T,w)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,w,U,D){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,w,U,D),se.viewport(R.copy(ue).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,w,U,D){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,w,U,D),se.scissor(k.copy(me).multiplyScalar(H).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){se.setScissorTest(Me=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){oe=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,w=!0,U=!0){let D=0;if(T){let F=!1;if(I!==null){let Y=I.texture.format;F=Y===Va||Y===za||Y===ka}if(F){let Y=I.texture.type,ne=Y===Dn||Y===di||Y===ds||Y===fs||Y===Oa||Y===Ha,fe=Le.getClearColor(),_e=Le.getClearAlpha(),Be=fe.r,He=fe.g,Ue=fe.b;ne?(g[0]=Be,g[1]=He,g[2]=Ue,g[3]=_e,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=Be,v[1]=He,v[2]=Ue,v[3]=_e,B.clearBufferiv(B.COLOR,0,v))}else D|=B.COLOR_BUFFER_BIT}w&&(D|=B.DEPTH_BUFFER_BIT),U&&(D|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Le.dispose(),Ae.dispose(),qe.dispose(),ie.dispose(),_.dispose(),W.dispose(),Q.dispose(),nt.dispose(),z.dispose(),Se.dispose(),te.dispose(),te.removeEventListener("sessionstart",dt),te.removeEventListener("sessionend",xt),yt.stop()};function G(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=de.autoReset,w=Re.enabled,U=Re.autoUpdate,D=Re.needsUpdate,F=Re.type;xe(),de.autoReset=T,Re.enabled=w,Re.autoUpdate=U,Re.needsUpdate=D,Re.type=F}function le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ye(T){let w=T.target;w.removeEventListener("dispose",ye),Ve(w)}function Ve(T){ze(T),ie.remove(T)}function ze(T){let w=ie.get(T).programs;w!==void 0&&(w.forEach(function(U){Se.releaseProgram(U)}),T.isShaderMaterial&&Se.releaseShaderCache(T))}this.renderBufferDirect=function(T,w,U,D,F,Y){w===null&&(w=Pe);let ne=F.isMesh&&F.matrixWorld.determinant()<0,fe=Ms(T,w,U,D,F);se.setMaterial(D,ne);let _e=U.index,Be=1;if(D.wireframe===!0){if(_e=j.getWireframeAttribute(U),_e===void 0)return;Be=2}let He=U.drawRange,Ue=U.attributes.position,$e=He.start*Be,Qe=(He.start+He.count)*Be;Y!==null&&($e=Math.max($e,Y.start*Be),Qe=Math.min(Qe,(Y.start+Y.count)*Be)),_e!==null?($e=Math.max($e,0),Qe=Math.min(Qe,_e.count)):Ue!=null&&($e=Math.max($e,0),Qe=Math.min(Qe,Ue.count));let gt=Qe-$e;if(gt<0||gt===1/0)return;nt.setup(F,D,fe,U,_e);let ut,et=Te;if(_e!==null&&(ut=J.get(_e),et=Ge,et.setIndex(ut)),F.isMesh)D.wireframe===!0?(se.setLineWidth(D.wireframeLinewidth*ke()),et.setMode(B.LINES)):et.setMode(B.TRIANGLES);else if(F.isLine){let Oe=D.linewidth;Oe===void 0&&(Oe=1),se.setLineWidth(Oe*ke()),F.isLineSegments?et.setMode(B.LINES):F.isLineLoop?et.setMode(B.LINE_LOOP):et.setMode(B.LINE_STRIP)}else F.isPoints?et.setMode(B.POINTS):F.isSprite&&et.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Oe=F._multiDrawStarts,bt=F._multiDrawCounts,it=F._multiDrawCount,Vt=_e?J.get(_e).bytesPerElement:1,Tn=ie.get(D).currentProgram.getUniforms();for(let Dt=0;Dt<it;Dt++)Tn.setValue(B,"_gl_DrawID",Dt),et.render(Oe[Dt]/Vt,bt[Dt])}else if(F.isInstancedMesh)et.renderInstances($e,gt,F.count);else if(U.isInstancedBufferGeometry){let Oe=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,bt=Math.min(U.instanceCount,Oe);et.renderInstances($e,gt,bt)}else et.render($e,gt)};function ge(T,w,U){T.transparent===!0&&T.side===Ut&&T.forceSinglePass===!1?(T.side=Wt,T.needsUpdate=!0,En(T,w,U),T.side=Xn,T.needsUpdate=!0,En(T,w,U),T.side=Ut):En(T,w,U)}this.compile=function(T,w,U=null){U===null&&(U=T),u=qe.get(U),u.init(w),M.push(u),U.traverseVisible(function(F){F.isLight&&F.layers.test(w.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),T!==U&&T.traverseVisible(function(F){F.isLight&&F.layers.test(w.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let D=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let Y=F.material;if(Y)if(Array.isArray(Y))for(let ne=0;ne<Y.length;ne++){let fe=Y[ne];ge(fe,U,F),D.add(fe)}else ge(Y,U,F),D.add(Y)}),u=M.pop(),D},this.compileAsync=function(T,w,U=null){let D=this.compile(T,w,U);return new Promise(F=>{function Y(){if(D.forEach(function(ne){ie.get(ne).currentProgram.isReady()&&D.delete(ne)}),D.size===0){F(T);return}setTimeout(Y,10)}K.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let Ne=null;function Ke(T){Ne&&Ne(T)}function dt(){yt.stop()}function xt(){yt.start()}let yt=new ru;yt.setAnimationLoop(Ke),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(T){Ne=T,te.setAnimationLoop(T),T===null?yt.stop():yt.start()},te.addEventListener("sessionstart",dt),te.addEventListener("sessionend",xt),this.render=function(T,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(w),w=te.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,w,I),u=qe.get(T,M.length),u.init(w),M.push(u),Ce.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),Z.setFromProjectionMatrix(Ce),ce=this.localClippingEnabled,ee=pe.init(this.clippingPlanes,ce),m=Ae.get(T,E.length),m.init(),E.push(m),te.enabled===!0&&te.isPresenting===!0){let Y=y.xr.getDepthSensingMesh();Y!==null&&qt(Y,w,-1/0,y.sortObjects)}qt(T,w,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,oe),Xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Xe&&Le.addToRenderList(m,T),this.info.render.frame++,ee===!0&&pe.beginShadows();let U=u.state.shadowsArray;Re.render(U,T,w),ee===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let D=m.opaque,F=m.transmissive;if(u.setupLights(),w.isArrayCamera){let Y=w.cameras;if(F.length>0)for(let ne=0,fe=Y.length;ne<fe;ne++){let _e=Y[ne];pi(D,F,T,_e)}Xe&&Le.render(T);for(let ne=0,fe=Y.length;ne<fe;ne++){let _e=Y[ne];hn(m,T,_e,_e.viewport)}}else F.length>0&&pi(D,F,T,w),Xe&&Le.render(T),hn(m,T,w);I!==null&&A===0&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,w),nt.resetDefaultState(),S=-1,x=null,M.pop(),M.length>0?(u=M[M.length-1],ee===!0&&pe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function qt(T,w,U,D){if(T.visible===!1)return;if(T.layers.test(w.layers)){if(T.isGroup)U=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(w);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){D&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ce);let ne=Q.update(T),fe=T.material;fe.visible&&m.push(T,ne,fe,U,Ie.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){let ne=Q.update(T),fe=T.material;if(D&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Ie.copy(ne.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(Ce)),Array.isArray(fe)){let _e=ne.groups;for(let Be=0,He=_e.length;Be<He;Be++){let Ue=_e[Be],$e=fe[Ue.materialIndex];$e&&$e.visible&&m.push(T,ne,$e,U,Ie.z,Ue)}}else fe.visible&&m.push(T,ne,fe,U,Ie.z,null)}}let Y=T.children;for(let ne=0,fe=Y.length;ne<fe;ne++)qt(Y[ne],w,U,D)}function hn(T,w,U,D){let F=T.opaque,Y=T.transmissive,ne=T.transparent;u.setupLightsView(U),ee===!0&&pe.setGlobalState(y.clippingPlanes,U),D&&se.viewport(R.copy(D)),F.length>0&&un(F,w,U),Y.length>0&&un(Y,w,U),ne.length>0&&un(ne,w,U),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function pi(T,w,U,D){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[D.id]===void 0&&(u.state.transmissionRenderTarget[D.id]=new Rn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?vn:Dn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let Y=u.state.transmissionRenderTarget[D.id],ne=D.viewport||R;Y.setSize(ne.z*y.transmissionResolutionScale,ne.w*y.transmissionResolutionScale);let fe=y.getRenderTarget();y.setRenderTarget(Y),y.getClearColor(N),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Xe&&Le.render(U);let _e=y.toneMapping;y.toneMapping=bn;let Be=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),u.setupLightsView(D),ee===!0&&pe.setGlobalState(y.clippingPlanes,D),un(T,U,D),C.updateMultisampleRenderTarget(Y),C.updateRenderTargetMipmap(Y),K.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ue=0,$e=w.length;Ue<$e;Ue++){let Qe=w[Ue],gt=Qe.object,ut=Qe.geometry,et=Qe.material,Oe=Qe.group;if(et.side===Ut&&gt.layers.test(D.layers)){let bt=et.side;et.side=Wt,et.needsUpdate=!0,mi(gt,U,D,ut,et,Oe),et.side=bt,et.needsUpdate=!0,He=!0}}He===!0&&(C.updateMultisampleRenderTarget(Y),C.updateRenderTargetMipmap(Y))}y.setRenderTarget(fe),y.setClearColor(N,X),Be!==void 0&&(D.viewport=Be),y.toneMapping=_e}function un(T,w,U){let D=w.isScene===!0?w.overrideMaterial:null;for(let F=0,Y=T.length;F<Y;F++){let ne=T[F],fe=ne.object,_e=ne.geometry,Be=ne.group,He=ne.material;He.allowOverride===!0&&D!==null&&(He=D),fe.layers.test(U.layers)&&mi(fe,w,U,_e,He,Be)}}function mi(T,w,U,D,F,Y){T.onBeforeRender(y,w,U,D,F,Y),T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,w,U,D,T,Y),F.transparent===!0&&F.side===Ut&&F.forceSinglePass===!1?(F.side=Wt,F.needsUpdate=!0,y.renderBufferDirect(U,w,D,F,T,Y),F.side=Xn,F.needsUpdate=!0,y.renderBufferDirect(U,w,D,F,T,Y),F.side=Ut):y.renderBufferDirect(U,w,D,F,T,Y),T.onAfterRender(y,w,U,D,F,Y)}function En(T,w,U){w.isScene!==!0&&(w=Pe);let D=ie.get(T),F=u.state.lights,Y=u.state.shadowsArray,ne=F.state.version,fe=Se.getParameters(T,F.state,Y,w,U),_e=Se.getProgramCacheKey(fe),Be=D.programs;D.environment=T.isMeshStandardMaterial?w.environment:null,D.fog=w.fog,D.envMap=(T.isMeshStandardMaterial?W:_).get(T.envMap||D.environment),D.envMapRotation=D.environment!==null&&T.envMap===null?w.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",ye),Be=new Map,D.programs=Be);let He=Be.get(_e);if(He!==void 0){if(D.currentProgram===He&&D.lightsStateVersion===ne)return gi(T,fe),He}else fe.uniforms=Se.getUniforms(T),T.onBeforeCompile(fe,y),He=Se.acquireProgram(fe,_e),Be.set(_e,He),D.uniforms=fe.uniforms;let Ue=D.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=pe.uniform),gi(T,fe),D.needsLights=Vi(T),D.lightsStateVersion=ne,D.needsLights&&(Ue.ambientLightColor.value=F.state.ambient,Ue.lightProbe.value=F.state.probe,Ue.directionalLights.value=F.state.directional,Ue.directionalLightShadows.value=F.state.directionalShadow,Ue.spotLights.value=F.state.spot,Ue.spotLightShadows.value=F.state.spotShadow,Ue.rectAreaLights.value=F.state.rectArea,Ue.ltc_1.value=F.state.rectAreaLTC1,Ue.ltc_2.value=F.state.rectAreaLTC2,Ue.pointLights.value=F.state.point,Ue.pointLightShadows.value=F.state.pointShadow,Ue.hemisphereLights.value=F.state.hemi,Ue.directionalShadowMap.value=F.state.directionalShadowMap,Ue.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ue.spotShadowMap.value=F.state.spotShadowMap,Ue.spotLightMatrix.value=F.state.spotLightMatrix,Ue.spotLightMap.value=F.state.spotLightMap,Ue.pointShadowMap.value=F.state.pointShadowMap,Ue.pointShadowMatrix.value=F.state.pointShadowMatrix),D.currentProgram=He,D.uniformsList=null,He}function Kn(T){if(T.uniformsList===null){let w=T.currentProgram.getUniforms();T.uniformsList=xs.seqWithValue(w.seq,T.uniforms)}return T.uniformsList}function gi(T,w){let U=ie.get(T);U.outputColorSpace=w.outputColorSpace,U.batching=w.batching,U.batchingColor=w.batchingColor,U.instancing=w.instancing,U.instancingColor=w.instancingColor,U.instancingMorph=w.instancingMorph,U.skinning=w.skinning,U.morphTargets=w.morphTargets,U.morphNormals=w.morphNormals,U.morphColors=w.morphColors,U.morphTargetsCount=w.morphTargetsCount,U.numClippingPlanes=w.numClippingPlanes,U.numIntersection=w.numClipIntersection,U.vertexAlphas=w.vertexAlphas,U.vertexTangents=w.vertexTangents,U.toneMapping=w.toneMapping}function Ms(T,w,U,D,F){w.isScene!==!0&&(w=Pe),C.resetTextureUnits();let Y=w.fog,ne=D.isMeshStandardMaterial?w.environment:null,fe=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ci,_e=(D.isMeshStandardMaterial?W:_).get(D.envMap||ne),Be=D.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,He=!!U.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Ue=!!U.morphAttributes.position,$e=!!U.morphAttributes.normal,Qe=!!U.morphAttributes.color,gt=bn;D.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(gt=y.toneMapping);let ut=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=ut!==void 0?ut.length:0,Oe=ie.get(D),bt=u.state.lights;if(ee===!0&&(ce===!0||T!==x)){let Gt=T===x&&D.id===S;pe.setState(D,T,Gt)}let it=!1;D.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==bt.state.version||Oe.outputColorSpace!==fe||F.isBatchedMesh&&Oe.batching===!1||!F.isBatchedMesh&&Oe.batching===!0||F.isBatchedMesh&&Oe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Oe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Oe.instancing===!1||!F.isInstancedMesh&&Oe.instancing===!0||F.isSkinnedMesh&&Oe.skinning===!1||!F.isSkinnedMesh&&Oe.skinning===!0||F.isInstancedMesh&&Oe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Oe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Oe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Oe.instancingMorph===!1&&F.morphTexture!==null||Oe.envMap!==_e||D.fog===!0&&Oe.fog!==Y||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==He||Oe.morphTargets!==Ue||Oe.morphNormals!==$e||Oe.morphColors!==Qe||Oe.toneMapping!==gt||Oe.morphTargetsCount!==et)&&(it=!0):(it=!0,Oe.__version=D.version);let Vt=Oe.currentProgram;it===!0&&(Vt=En(D,w,F));let Tn=!1,Dt=!1,wn=!1,vt=Vt.getUniforms(),dn=Oe.uniforms;if(se.useProgram(Vt.program)&&(Tn=!0,Dt=!0,wn=!0),D.id!==S&&(S=D.id,Dt=!0),Tn||x!==T){se.buffers.depth.getReversed()?(he.copy(T.projectionMatrix),Ah(he),Ch(he),vt.setValue(B,"projectionMatrix",he)):vt.setValue(B,"projectionMatrix",T.projectionMatrix),vt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Yt=vt.map.cameraPosition;Yt!==void 0&&Yt.setValue(B,Fe.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&vt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Dt=!0,wn=!0)}if(F.isSkinnedMesh){vt.setOptional(B,F,"bindMatrix"),vt.setOptional(B,F,"bindMatrixInverse");let Gt=F.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),vt.setValue(B,"boneTexture",Gt.boneTexture,C))}F.isBatchedMesh&&(vt.setOptional(B,F,"batchingTexture"),vt.setValue(B,"batchingTexture",F._matricesTexture,C),vt.setOptional(B,F,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",F._indirectTexture,C),vt.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",F._colorsTexture,C));let fn=U.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&De.update(F,U,Vt),(Dt||Oe.receiveShadow!==F.receiveShadow)&&(Oe.receiveShadow=F.receiveShadow,vt.setValue(B,"receiveShadow",F.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(dn.envMap.value=_e,dn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),D.isMeshStandardMaterial&&D.envMap===null&&w.environment!==null&&(dn.envMapIntensity.value=w.environmentIntensity),Dt&&(vt.setValue(B,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&vi(dn,wn),Y&&D.fog===!0&&ve.refreshFogUniforms(dn,Y),ve.refreshMaterialUniforms(dn,D,H,q,u.state.transmissionRenderTarget[T.id]),xs.upload(B,Kn(Oe),dn,C)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(xs.upload(B,Kn(Oe),dn,C),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&vt.setValue(B,"center",F.center),vt.setValue(B,"modelViewMatrix",F.modelViewMatrix),vt.setValue(B,"normalMatrix",F.normalMatrix),vt.setValue(B,"modelMatrix",F.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){let Gt=D.uniformsGroups;for(let Yt=0,wo=Gt.length;Yt<wo;Yt++){let xi=Gt[Yt];z.update(xi,Vt),z.bind(xi,Vt)}}return Vt}function vi(T,w){T.ambientLightColor.needsUpdate=w,T.lightProbe.needsUpdate=w,T.directionalLights.needsUpdate=w,T.directionalLightShadows.needsUpdate=w,T.pointLights.needsUpdate=w,T.pointLightShadows.needsUpdate=w,T.spotLights.needsUpdate=w,T.spotLightShadows.needsUpdate=w,T.rectAreaLights.needsUpdate=w,T.hemisphereLights.needsUpdate=w}function Vi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,w,U){let D=ie.get(T);D.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),ie.get(T.texture).__webglTexture=w,ie.get(T.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:U,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,w){let U=ie.get(T);U.__webglFramebuffer=w,U.__useDefaultFramebuffer=w===void 0};let ht=B.createFramebuffer();this.setRenderTarget=function(T,w=0,U=0){I=T,P=w,A=U;let D=!0,F=null,Y=!1,ne=!1;if(T){let _e=ie.get(T);if(_e.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(B.FRAMEBUFFER,null),D=!1;else if(_e.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(_e.__hasExternalTextures)C.rebindTextures(T,ie.get(T.texture).__webglTexture,ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(_e.__boundDepthTexture!==Ue){if(Ue!==null&&ie.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ne=!0);let He=ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[w])?F=He[w][U]:F=He[w],Y=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?F=ie.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?F=He[U]:F=He,R.copy(T.viewport),k.copy(T.scissor),b=T.scissorTest}else R.copy(ue).multiplyScalar(H).floor(),k.copy(me).multiplyScalar(H).floor(),b=Me;if(U!==0&&(F=ht),se.bindFramebuffer(B.FRAMEBUFFER,F)&&D&&se.drawBuffers(T,F),se.viewport(R),se.scissor(k),se.setScissorTest(b),Y){let _e=ie.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+w,_e.__webglTexture,U)}else if(ne){let _e=ie.get(T.texture),Be=w;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,U,Be)}else if(T!==null&&U!==0){let _e=ie.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,U)}S=-1},this.readRenderTargetPixels=function(T,w,U,D,F,Y,ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ne!==void 0&&(fe=fe[ne]),fe){se.bindFramebuffer(B.FRAMEBUFFER,fe);try{let _e=T.texture,Be=_e.format,He=_e.type;if(!re.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=T.width-D&&U>=0&&U<=T.height-F&&B.readPixels(w,U,D,F,We.convert(Be),We.convert(He),Y)}finally{let _e=I!==null?ie.get(I).__webglFramebuffer:null;se.bindFramebuffer(B.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(T,w,U,D,F,Y,ne){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ne!==void 0&&(fe=fe[ne]),fe)if(w>=0&&w<=T.width-D&&U>=0&&U<=T.height-F){se.bindFramebuffer(B.FRAMEBUFFER,fe);let _e=T.texture,Be=_e.format,He=_e.type;if(!re.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ue),B.bufferData(B.PIXEL_PACK_BUFFER,Y.byteLength,B.STREAM_READ),B.readPixels(w,U,D,F,We.convert(Be),We.convert(He),0);let $e=I!==null?ie.get(I).__webglFramebuffer:null;se.bindFramebuffer(B.FRAMEBUFFER,$e);let Qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wh(B,Qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ue),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Y),B.deleteBuffer(Ue),B.deleteSync(Qe),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,w=null,U=0){let D=Math.pow(2,-U),F=Math.floor(T.image.width*D),Y=Math.floor(T.image.height*D),ne=w!==null?w.x:0,fe=w!==null?w.y:0;C.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,U,0,0,ne,fe,F,Y),se.unbindTexture()};let ft=B.createFramebuffer(),Jn=B.createFramebuffer();this.copyTextureToTexture=function(T,w,U=null,D=null,F=0,Y=null){Y===null&&(F!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=F,F=0):Y=0);let ne,fe,_e,Be,He,Ue,$e,Qe,gt,ut=T.isCompressedTexture?T.mipmaps[Y]:T.image;if(U!==null)ne=U.max.x-U.min.x,fe=U.max.y-U.min.y,_e=U.isBox3?U.max.z-U.min.z:1,Be=U.min.x,He=U.min.y,Ue=U.isBox3?U.min.z:0;else{let fn=Math.pow(2,-F);ne=Math.floor(ut.width*fn),fe=Math.floor(ut.height*fn),T.isDataArrayTexture?_e=ut.depth:T.isData3DTexture?_e=Math.floor(ut.depth*fn):_e=1,Be=0,He=0,Ue=0}D!==null?($e=D.x,Qe=D.y,gt=D.z):($e=0,Qe=0,gt=0);let et=We.convert(w.format),Oe=We.convert(w.type),bt;w.isData3DTexture?(C.setTexture3D(w,0),bt=B.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(C.setTexture2DArray(w,0),bt=B.TEXTURE_2D_ARRAY):(C.setTexture2D(w,0),bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,w.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,w.unpackAlignment);let it=B.getParameter(B.UNPACK_ROW_LENGTH),Vt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Tn=B.getParameter(B.UNPACK_SKIP_PIXELS),Dt=B.getParameter(B.UNPACK_SKIP_ROWS),wn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ut.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),B.pixelStorei(B.UNPACK_SKIP_ROWS,He),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue);let vt=T.isDataArrayTexture||T.isData3DTexture,dn=w.isDataArrayTexture||w.isData3DTexture;if(T.isDepthTexture){let fn=ie.get(T),Gt=ie.get(w),Yt=ie.get(fn.__renderTarget),wo=ie.get(Gt.__renderTarget);se.bindFramebuffer(B.READ_FRAMEBUFFER,Yt.__webglFramebuffer),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,wo.__webglFramebuffer);for(let xi=0;xi<_e;xi++)vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ie.get(T).__webglTexture,F,Ue+xi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ie.get(w).__webglTexture,Y,gt+xi)),B.blitFramebuffer(Be,He,ne,fe,$e,Qe,ne,fe,B.DEPTH_BUFFER_BIT,B.NEAREST);se.bindFramebuffer(B.READ_FRAMEBUFFER,null),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||ie.has(T)){let fn=ie.get(T),Gt=ie.get(w);se.bindFramebuffer(B.READ_FRAMEBUFFER,ft),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jn);for(let Yt=0;Yt<_e;Yt++)vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,F,Ue+Yt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,F),dn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.__webglTexture,Y,gt+Yt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Gt.__webglTexture,Y),F!==0?B.blitFramebuffer(Be,He,ne,fe,$e,Qe,ne,fe,B.COLOR_BUFFER_BIT,B.NEAREST):dn?B.copyTexSubImage3D(bt,Y,$e,Qe,gt+Yt,Be,He,ne,fe):B.copyTexSubImage2D(bt,Y,$e,Qe,Be,He,ne,fe);se.bindFramebuffer(B.READ_FRAMEBUFFER,null),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dn?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(bt,Y,$e,Qe,gt,ne,fe,_e,et,Oe,ut.data):w.isCompressedArrayTexture?B.compressedTexSubImage3D(bt,Y,$e,Qe,gt,ne,fe,_e,et,ut.data):B.texSubImage3D(bt,Y,$e,Qe,gt,ne,fe,_e,et,Oe,ut):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Y,$e,Qe,ne,fe,et,Oe,ut.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Y,$e,Qe,ut.width,ut.height,et,ut.data):B.texSubImage2D(B.TEXTURE_2D,Y,$e,Qe,ne,fe,et,Oe,ut);B.pixelStorei(B.UNPACK_ROW_LENGTH,it),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Tn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Dt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,wn),Y===0&&w.generateMipmaps&&B.generateMipmap(bt),se.unbindTexture()},this.copyTextureToTexture3D=function(T,w,U=null,D=null,F=0){return dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,w,U,D,F)},this.initRenderTarget=function(T){ie.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),se.unbindTexture()},this.resetState=function(){P=0,A=0,I=null,se.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Fn=6.4,fi=7.2,_s=.34,It=Fn*.97,Xt=fi*.97,h0=1.18,u0=1.54,pr=8,d0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77],So=28,tc=127;function ct(i,e,t){return i<e?e:i>t?t:i}function du(i,e,t){let n=ct((t-i)/(e-i),0,1);return n*n*(3-2*n)}function f0(i){let e=ct(i,0,5),t=[0,0,0,0,0,0],n=Math.min(4,Math.floor(e)),s=du(0,1,e-n);return t[n]=1-s,t[n+1]=s,t}var hu=[{eye:[7,5.2,7.9],target:[0,.14,-.05],fov:39},{eye:[6.2,5.5,7.5],target:[0,.22,.05],fov:39},{eye:[8.45,4.75,5.95],target:[0,.58,.05],fov:39},{eye:[6.35,4.15,7.45],target:[0,.3,.12],fov:39},{eye:[3.9,8.15,7.25],target:[0,.16,.08],fov:38},{eye:[6.35,4.95,9.2],target:[-.12,.42,.42],fov:40}];function p0(i,e=0,t=0){let n=ct(i,0,5),s=Math.min(4,Math.floor(n)),r=Math.min(5,s+1),a=du(0,1,n-s),o=hu[s],l=hu[r],c=[o.target[0]+(l.target[0]-o.target[0])*a,o.target[1]+(l.target[1]-o.target[1])*a,o.target[2]+(l.target[2]-o.target[2])*a],h=o.eye[0]+(l.eye[0]-o.eye[0])*a,d=o.eye[1]+(l.eye[1]-o.eye[1])*a,f=o.eye[2]+(l.eye[2]-o.eye[2])*a;if(Math.abs(e)>1e-5||Math.abs(t)>1e-5){let p=h-c[0],g=d-c[1],v=f-c[2],m=Math.hypot(p,g,v),u=Math.atan2(p,v)+e,E=Math.asin(ct(g/Math.max(m,1e-5),-.95,.95)),M=ct(E+t,.16,1.32),y=Math.cos(M);h=c[0]+m*y*Math.sin(u),d=c[1]+m*Math.sin(M),f=c[2]+m*y*Math.cos(u)}return{eye:[h,d,f],target:c,fov:o.fov+(l.fov-o.fov)*a}}var jt=`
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
`;function m0(){let i=Fn*.5,e=fi*.5,t=.22,n=new hs;n.moveTo(-i+t,-e),n.lineTo(i-t,-e),n.lineTo(i,-e+t),n.lineTo(i,e-t),n.lineTo(i-t,e),n.lineTo(-i+t,e),n.lineTo(-i,e-t),n.lineTo(-i,-e+t),n.closePath();let s=new nr(n,{depth:_s-.08,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:1});return s.rotateX(Math.PI*.5),s.translate(0,-.04,0),s.computeVertexNormals(),s}function uu(i,e){let t=i.length;for(let n=0;n<t;n++)e[n]=ac(i[n])}var bo=class{constructor(e,t){this.kind="webgl";this.disposables=[];this.texNx=2;this.texNz=2;this.t0HalfBuf=null;this.t1HalfBuf=null;this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=d0;this.inputSlotGroups=[];this.inputCores=[];this.inputStreaks=[];this.inputCollars=[];this.detectorSlotGroups=[];this.detectorPillars=[];this.detectorCaps=[];this.detectorHalos=[];this.detectorGhostBoxes=[];this.detectorGhostEdges=[];this.destroyed=!1;this.canvas=e,t&&(this.channelX=t.channelX),this.renderer=new _o({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setClearColor(461588,1),this.renderer.toneMapping=bn;let n=this.renderer.capabilities.isWebGL2,s=n||this.renderer.extensions.has("OES_texture_float"),r=this.renderer.extensions.has("OES_texture_float_linear"),a=n||this.renderer.extensions.has("OES_texture_half_float"),o=n||this.renderer.extensions.has("OES_texture_half_float_linear");s&&r?(this.texType=cn,this.texFilter=Zt):a&&o?(this.texType=vn,this.texFilter=Zt):s?(this.texType=cn,this.texFilter=Lt):(this.texType=vn,this.texFilter=Lt),this.scene=new Gs,this.scene.background=new Je(461588),this.scene.fog=new Vs(461588,.035),this.camera=new Ot(38,16/10,.1,60),this.t0Tex=this.createFieldDataTexture(2,2),this.t1Tex=this.createFieldDataTexture(2,2),this.sharedUniforms={uT0:{value:this.t0Tex},uT1:{value:this.t1Tex},uTexelSize:{value:new we(1/192,1/128)},uW0:{value:1},uW1:{value:0},uW2:{value:0},uW3:{value:0},uW4:{value:0},uW5:{value:0},uH:{value:h0},uIref:{value:1},uIncoherentMix:{value:0},uWeightGamma:{value:0},uKDiff:{value:t?.kDiff??.0054},uScanZ:{value:.5},uOpticalPhase:{value:0},uPockelsY:{value:.04},uCatchmentPsi:{value:new we(0,0)}},this.buildFloorGrid(),this.buildDielectricCrystalSlab(),this.buildInputFiberCouplers(),this.buildOutputPhotodiodeArray(),this.buildPrimaryWavefieldSurface(),this.ghostVeilLines=this.buildGhostIncoherentVeil();let l=this.buildPockelsExplodedLayer();this.pockelsGroup=l.group,this.pockelsPlaneMesh=l.plane,this.pockelsBorder=l.border,this.pockelsBeams=l.beams,this.pockelsForceArrows=l.forceArrows;let c=this.buildPoyntingFluxLayer();this.poyntingGroup=c.group,this.poyntingLines=c.lines,this.poyntingPosAttr=c.posAttr,this.poyntingUvAttr=c.uvAttr,this.poyntingKappaAttr=c.kappaAttr,this.poyntingCatchAttr=c.catchAttr,this.poyntingIntenAttr=c.intenAttr,this.crossSectionGroup=this.buildMetrologyCrossSections(),this.ridgelineGroup=this.buildRidgelineSlices();let h=this.buildLaserScanPlane();this.scanPlaneGroup=h.group,this.scanUpperLine=h.upperLine}createFieldDataTexture(e,t){let n=e*t*4,s=this.texType===vn?new Uint16Array(n):new Float32Array(n),r=new Ws(s,e,t,Jt,this.texType);return r.minFilter=this.texFilter,r.magFilter=this.texFilter,r.wrapS=Sn,r.wrapT=Sn,r.generateMipmaps=!1,r.needsUpdate=!0,r}channelWorldX(e){return(this.channelX[e]??-.77+1.54*e/7)*(It*.5)}syncChannelPositions(){for(let e=0;e<pr;e++){let t=this.channelWorldX(e);this.inputSlotGroups[e]&&(this.inputSlotGroups[e].position.x=t),this.detectorSlotGroups[e]&&(this.detectorSlotGroups[e].position.x=t)}}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.sharedUniforms.uKDiff.value=s.kDiff,s.channelX!==this.channelX&&(this.channelX=s.channelX,this.syncChannelPositions()));let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e;(r!==this.texNx||a!==this.texNz)&&(this.t0Tex.dispose(),this.t1Tex.dispose(),this.texNx=r,this.texNz=a,this.t0Tex=this.createFieldDataTexture(r,a),this.t1Tex=this.createFieldDataTexture(r,a),this.sharedUniforms.uT0.value=this.t0Tex,this.sharedUniforms.uT1.value=this.t1Tex,this.sharedUniforms.uTexelSize.value.set(1/r,1/a),this.texType===vn&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data)),this.texType===vn?((!this.t0HalfBuf||this.t0HalfBuf.length!==o.length)&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data),uu(o,this.t0HalfBuf),uu(l,this.t1HalfBuf)):(this.t0Tex.image.data.set(o),this.t1Tex.image.data.set(l)),this.t0Tex.needsUpdate=!0,this.t1Tex.needsUpdate=!0,this.sharedUniforms.uIref.value=Math.max(t.refs.iRef,1e-6),this.sharedUniforms.uCatchmentPsi.value.set(e.winnerCatchmentPsi[0],e.winnerCatchmentPsi[1]),this.updatePoyntingGeometry(e)}updatePoyntingGeometry(e){let t=_r(e,So),n=this.poyntingPosAttr.array,s=this.poyntingUvAttr.array,r=this.poyntingKappaAttr.array,a=this.poyntingCatchAttr.array,o=this.poyntingIntenAttr.array,l=So*tc*2,c=0;for(let h=0;h<t.length&&h<So;h++){let d=t[h],f=d.u.length,p=d.inWinnerCatchment?1:0,g=f-1>tc?2:1;for(let v=0;v+g<f&&!(c+2>l);v+=g){let m=Math.min(f-1,v+g),u=d.u[v],E=d.v[v],M=d.u[m],y=d.v[m],L=c*3;n[L]=(u-.5)*It,n[L+1]=0,n[L+2]=(E-.5)*Xt;let P=c*2;s[P]=u,s[P+1]=E,r[c]=d.kappa[v],a[c]=p,o[c]=d.intensity[v],c++;let A=c*3;n[A]=(M-.5)*It,n[A+1]=0,n[A+2]=(y-.5)*Xt;let I=c*2;s[I]=M,s[I+1]=y,r[c]=d.kappa[m],a[c]=p,o[c]=d.intensity[m],c++}}this.poyntingLines.geometry.setDrawRange(0,c),this.poyntingPosAttr.needsUpdate=!0,this.poyntingUvAttr.needsUpdate=!0,this.poyntingKappaAttr.needsUpdate=!0,this.poyntingCatchAttr.needsUpdate=!0,this.poyntingIntenAttr.needsUpdate=!0}buildFloorGrid(){let e=new on(24,24,1,1);e.rotateX(-Math.PI*.5);let t=new lt({transparent:!0,depthWrite:!1,uniforms:{uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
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

          float scanWorldZ = mix(${(-Xt*.5).toFixed(3)}, ${(Xt*.5).toFixed(3)}, uScanZ);
          float scanHalo = exp(-pow((p.y - scanWorldZ) * 2.2, 2.0)) * smoothstep(5.4, 2.6, abs(p.x));

          vec3 col = vec3(0.24, 0.45, 0.72) * (majorLine * 0.24 + minorLine * 0.07);
          col += vec3(0.22, 0.74, 0.97) * scanHalo * 0.12;

          float alpha = (majorLine * 0.28 + minorLine * 0.09 + scanHalo * 0.14) * radialFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),n=new at(e,t);n.position.y=-_s-.025,this.scene.add(n),this.disposables.push(e,t)}buildDielectricCrystalSlab(){let e=m0(),t=new lt({transparent:!0,depthWrite:!0,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${jt}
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
            (vWorldPos.x / ${It.toFixed(4)}) + 0.5,
            (vWorldPos.z / ${Xt.toFixed(4)}) + 0.5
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
      `}),n=new at(e,t);n.renderOrder=1,this.scene.add(n);let s=new Ii(e,24),r=new Pn({color:6333946,transparent:!0,opacity:.46}),a=new mn(s,r);a.renderOrder=2,this.scene.add(a),this.disposables.push(e,t,s,r)}buildInputFiberCouplers(){let e=new Pt,t=new cs(.082,.092,.42,12);t.rotateX(Math.PI*.5);let n=new Ht({color:1450552}),s=new cs(.108,.108,.06,12);s.rotateX(Math.PI*.5);let r=new ir(.062,12,12),a=new on(.07,.82);a.rotateX(-Math.PI*.5);let o=-fi*.5;for(let l=0;l<pr;l++){let c=new Pt;c.position.set(this.channelWorldX(l),0,0);let h=new at(t,n);h.position.set(0,-.14,o-.24),c.add(h);let d=new Ht({color:3044790}),f=new at(s,d);f.position.set(0,-.14,o-.04),c.add(f),this.inputCollars.push(f),this.disposables.push(d);let p=new Ht({color:3718648,transparent:!0,opacity:.9}),g=new at(r,p);g.position.set(0,-.055,o+.025),c.add(g),this.inputCores.push(g),this.disposables.push(p);let v=new Ht({color:3718648,transparent:!0,opacity:.35,blending:gn,depthWrite:!1}),m=new at(a,v);m.position.set(0,.018,o-.44),c.add(m),this.inputStreaks.push(m),this.disposables.push(v),e.add(c),this.inputSlotGroups.push(c)}this.scene.add(e),this.disposables.push(t,n,s,r,a)}buildOutputPhotodiodeArray(){let e=new Pt,t=fi*.5+.24,n=new rn(Fn*.94,.14,.46),s=new Ht({color:857640}),r=new at(n,s);r.position.set(0,-_s+.07,t),e.add(r);let a=new Ii(n),o=new Pn({color:3718648,transparent:!0,opacity:.3}),l=new mn(a,o);l.position.copy(r.position),e.add(l);let c=new rn(.46,.06,.34),h=new Ht({color:1715274}),d=new rn(.32,1,.2);d.translate(0,.5,0);let f=new rn(.36,.045,.24),p=new rn(.44,1,.3);p.translate(0,.5,0);let g=new rn(.42,1,.28);g.translate(0,.5,0);let v=new Ii(g),m=-_s+.19;for(let u=0;u<pr;u++){let E=new Pt;E.position.set(this.channelWorldX(u),0,0);let M=new at(c,h);M.position.set(0,-_s+.16,t),E.add(M);let y=new Ht({color:3044790,transparent:!0,opacity:.85}),L=new at(d,y);L.position.set(0,m,t),L.renderOrder=6,E.add(L),this.detectorPillars.push(L),this.disposables.push(y);let P=new Ht({color:14742270,transparent:!0,opacity:.92}),A=new at(f,P);A.position.set(0,m+.08,t),A.renderOrder=7,E.add(A),this.detectorCaps.push(A),this.disposables.push(P);let I=new Ht({color:3718648,transparent:!0,opacity:.15,blending:gn,depthWrite:!1}),S=new at(p,I);S.position.set(0,m,t),S.renderOrder=8,E.add(S),this.detectorHalos.push(S),this.disposables.push(I);let x=new Ht({color:9741240,transparent:!0,opacity:.08,depthWrite:!1}),R=new at(g,x);R.position.set(0,m,t),R.renderOrder=9,E.add(R),this.detectorGhostBoxes.push(R),this.disposables.push(x);let k=new Pn({color:13358561,transparent:!0,opacity:.52,depthWrite:!1}),b=new mn(v,k);b.position.set(0,m,t),b.renderOrder=10,E.add(b),this.detectorGhostEdges.push(b),this.disposables.push(k),e.add(E),this.detectorSlotGroups.push(E)}this.scene.add(e),this.disposables.push(n,s,a,o,c,h,d,f,p,g,v)}buildPrimaryWavefieldSurface(){let e=new on(It,Xt,192,128);e.rotateX(-Math.PI*.5);let t=new lt({transparent:!0,depthWrite:!0,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uKDiff:this.sharedUniforms.uKDiff,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase,uCatchmentPsi:this.sharedUniforms.uCatchmentPsi},vertexShader:`
        ${jt}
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
            clamp((position.x / ${It.toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${Xt.toFixed(4)}) + 0.5, 0.0, 1.0)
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
            -hx / (2.0 * epsX * ${It.toFixed(4)}),
            1.0,
            -hz / (2.0 * epsZ * ${Xt.toFixed(4)})
          ));

          vec4 wp = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * nObj);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${jt}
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
      `}),n=new at(e,t);n.renderOrder=3,this.scene.add(n),this.disposables.push(e,t)}buildGhostIncoherentVeil(){let a=new Float32Array(35328),o=new Float32Array(5888*2*2),l=0,c=0;for(let p=0;p<32;p++){let g=p/31,v=(g-.5)*Xt;for(let m=0;m<96;m++){let u=m/96,E=(m+1)/96;a[l++]=(u-.5)*It,a[l++]=0,a[l++]=v,o[c++]=u,o[c++]=g,a[l++]=(E-.5)*It,a[l++]=0,a[l++]=v,o[c++]=E,o[c++]=g}}for(let p=0;p<44;p++){let g=p/43,v=(g-.5)*It;for(let m=0;m<64;m++){let u=m/64,E=(m+1)/64;a[l++]=v,a[l++]=0,a[l++]=(u-.5)*Xt,o[c++]=g,o[c++]=u,a[l++]=v,a[l++]=0,a[l++]=(E-.5)*Xt,o[c++]=g,o[c++]=E}}let h=new mt;h.setAttribute("position",new tt(a,3)),h.setAttribute("aFieldUv",new tt(o,2));let d=new lt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${jt}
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
      `}),f=new mn(h,d);return f.renderOrder=6,this.scene.add(f),this.disposables.push(h,d),f}buildPockelsExplodedLayer(){let e=new Pt,t=new on(Fn*.96,fi*.96,1,1);t.rotateX(-Math.PI*.5);let n=new lt({transparent:!0,depthWrite:!1,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec2 vFieldUv;
        void main() {
          vFieldUv = vec2(
            clamp((position.x / ${(Fn*.96).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(fi*.96).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        ${jt}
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
      `}),s=new at(t,n);s.renderOrder=7,e.add(s);let r=Fn*.48,a=fi*.48,o=new mt().setFromPoints([new V(-r,.005,-a),new V(r,.005,-a),new V(r,.005,a),new V(-r,.005,a)]),l=new Pn({color:3462041,transparent:!0,opacity:0}),c=new qs(o,l);c.renderOrder=8,e.add(c);let h=6,d=8,f=h*d,p=new Float32Array(f*2*3),g=new Float32Array(f*2*2),v=new Float32Array(f*2),m=0,u=0,E=0;for(let $=0;$<d;$++){let oe=($+.5)/d,ue=(oe-.5)*(fi*.88);for(let me=0;me<h;me++){let Me=(me+.5)/h,Z=(Me-.5)*(Fn*.86);p[m++]=Z,p[m++]=1,p[m++]=ue,g[u++]=Me,g[u++]=oe,v[E++]=1,p[m++]=Z,p[m++]=0,p[m++]=ue,g[u++]=Me,g[u++]=oe,v[E++]=0}}let M=new mt;M.setAttribute("position",new tt(p,3)),M.setAttribute("aFieldUv",new tt(g,2)),M.setAttribute("aEnd",new tt(v,1));let y=new lt({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase},vertexShader:`
        ${jt}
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
      `}),L=new mn(M,y);L.renderOrder=6,e.add(L);let P=8,A=10,I=P*A,S=new Float32Array(I*6*3),x=new Float32Array(I*6*2),R=new Float32Array(I*6*2),k=[[0,0,1,0],[1,0,.68,.24],[1,0,.68,-.24]],b=0,N=0,X=0;for(let $=0;$<A;$++){let oe=($+.5)/A,ue=(oe-.5)*(Xt*.88);for(let me=0;me<P;me++){let Me=(me+.5)/P,Z=(Me-.5)*(It*.86);for(let[ee,ce,he,Ce]of k)S[b++]=Z,S[b++]=0,S[b++]=ue,x[N++]=Me,x[N++]=oe,R[X++]=ee,R[X++]=ce,S[b++]=Z,S[b++]=0,S[b++]=ue,x[N++]=Me,x[N++]=oe,R[X++]=he,R[X++]=Ce}}let O=new mt;O.setAttribute("position",new tt(S,3)),O.setAttribute("aFieldUv",new tt(x,2)),O.setAttribute("aLocal",new tt(R,2));let q=new lt({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY},vertexShader:`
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
      `}),H=new mn(O,q);return H.renderOrder=8,e.add(H),this.scene.add(e),this.disposables.push(t,n,o,l,M,y,O,q),{group:e,plane:s,border:c,beams:L,forceArrows:H}}buildPoyntingFluxLayer(){let e=new Pt,t=So*tc*2,n=new tt(new Float32Array(t*3),3),s=new tt(new Float32Array(t*2),2),r=new tt(new Float32Array(t),1),a=new tt(new Float32Array(t),1),o=new tt(new Float32Array(t),1);n.setUsage(Ni),s.setUsage(Ni),r.setUsage(Ni),a.setUsage(Ni),o.setUsage(Ni);let l=new mt;l.setAttribute("position",n),l.setAttribute("aFieldUv",s),l.setAttribute("aKappa",r),l.setAttribute("aCatchment",a),l.setAttribute("aInten",o),l.setDrawRange(0,0);let c=new lt({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${jt}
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
      `}),h=new mn(l,c);return h.renderOrder=9,h.frustumCulled=!1,e.add(h),this.scene.add(e),this.disposables.push(l,c),{group:e,lines:h,posAttr:n,uvAttr:s,kappaAttr:r,catchAttr:a,intenAttr:o}}buildMetrologyCrossSections(){let e=new Pt,t=[{zNorm:.015,color:new Je(16478597)},{zNorm:.5,color:new Je(3462041)},{zNorm:.985,color:new Je(3718648)}],n=160,s=It;for(let r of t){let a=(r.zNorm-.5)*Xt,o=new on(s,1,n,1);o.translate(0,.5,a);let l=new lt({transparent:!0,depthWrite:!1,side:Ut,blending:gn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${jt}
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
        `}),c=new at(o,l);c.renderOrder=8,e.add(c);let h=new Float32Array((n+1)*3);for(let g=0;g<=n;g++)h[g*3]=(g/n-.5)*s,h[g*3+1]=0,h[g*3+2]=a;let d=new mt;d.setAttribute("position",new tt(h,3));let f=new lt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${jt}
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
        `}),p=new Ln(d,f);p.renderOrder=10,e.add(p),this.disposables.push(o,l,d,f)}return this.scene.add(e),e}buildRidgelineSlices(){let e=new Pt,t=64,n=128,s=It,r=Xt,a=(n+1)*2,o=new Float32Array(t*a*3),l=new Float32Array(t*a*2),c=new Float32Array(t*a),h=[];for(let P=0;P<t;P++){let A=P/(t-1),I=(A-.5)*r,S=P*a;for(let x=0;x<=n;x++){let R=x/n,k=(R-.5)*s,b=S+x*2;o[b*3]=k,o[b*3+1]=0,o[b*3+2]=I,l[b*2]=R,l[b*2+1]=A,c[b]=0;let N=b+1;if(o[N*3]=k,o[N*3+1]=1,o[N*3+2]=I,l[N*2]=R,l[N*2+1]=A,c[N]=1,x<n){let X=S+(x+1)*2,O=X+1;h.push(b,X,O,b,O,N)}}}let d=new mt;d.setAttribute("position",new tt(o,3)),d.setAttribute("aFieldUv",new tt(l,2)),d.setAttribute("aTop",new tt(c,1)),d.setIndex(h);let f=new lt({transparent:!0,depthWrite:!0,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${jt}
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
      `}),p=new at(d,f);p.renderOrder=4,e.add(p);let g=t*n*2,v=new Float32Array(g*3),m=new Float32Array(g*2),u=0,E=0;for(let P=0;P<t;P++){let A=P/(t-1),I=(A-.5)*r;for(let S=0;S<n;S++){let x=S/n,R=(S+1)/n;v[u++]=(x-.5)*s,v[u++]=0,v[u++]=I,m[E++]=x,m[E++]=A,v[u++]=(R-.5)*s,v[u++]=0,v[u++]=I,m[E++]=R,m[E++]=A}}let M=new mt;M.setAttribute("position",new tt(v,3)),M.setAttribute("aFieldUv",new tt(m,2));let y=new lt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${jt}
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
      `}),L=new mn(M,y);return L.renderOrder=5,e.add(L),this.scene.add(e),this.disposables.push(d,f,M,y),e}buildLaserScanPlane(){let e=new Pt,t=Fn*1.01,n=1.24,s=new on(t,n,1,1);s.translate(0,n*.5-.12,0);let r=new lt({transparent:!0,depthWrite:!1,side:Ut,blending:gn,uniforms:{uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2},vertexShader:`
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
      `}),a=new at(s,r);a.renderOrder=10,e.add(a);let o=192,l=new on(It,1,o,1);l.translate(0,.5,0);let c=new lt({transparent:!0,depthWrite:!1,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${jt}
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
          float u = clamp((position.x / ${It.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),h=new at(l,c);h.renderOrder=11,e.add(h);let d=new Float32Array((o+1)*3);for(let L=0;L<=o;L++)d[L*3]=(L/o-.5)*It,d[L*3+1]=0,d[L*3+2]=0;let f=new mt;f.setAttribute("position",new tt(d,3));let p=new lt({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${jt}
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
          float u = clamp((position.x / ${It.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),g=new Ln(f,p);g.renderOrder=12,e.add(g);let v=new mt;v.setAttribute("position",new tt(new Float32Array(d),3));let m=new lt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${jt}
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
          float u = clamp((position.x / ${It.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),u=new Ln(v,m);u.renderOrder=12,e.add(u);let E=new mt().setFromPoints([new V(-Fn*.48,0,0),new V(Fn*.48,0,0)]),M=new Pn({color:7268279,transparent:!0,opacity:0}),y=new Ln(E,M);return y.renderOrder=12,e.add(y),this.scene.add(e),this.disposables.push(s,r,l,c,f,p,v,m,E,M),{group:e,upperLine:y}}resize(e,t,n){if(this.destroyed)return;let s=e,r=t;if(s===void 0||r===void 0){let h=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=h.width||this.canvas.width||1280,r=h.height||this.canvas.height||720}let a=Math.max(1,Math.round(s)),o=Math.max(1,Math.round(r)),l=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2);this.renderer.setPixelRatio(l),this.renderer.setSize(a,o,!1),this.camera.aspect=a/o,this.camera.updateProjectionMatrix()}render(e,t){if(this.destroyed)return;let[n,s,r,a,o,l]=f0(e.stageProgress),c=ct(e.scanZ,0,1),h=ct(e.weightGamma,0,1),d=ct(e.incoherentCompare,0,1);this.sharedUniforms.uW0.value=n,this.sharedUniforms.uW1.value=s,this.sharedUniforms.uW2.value=r,this.sharedUniforms.uW3.value=a,this.sharedUniforms.uW4.value=o,this.sharedUniforms.uW5.value=l,this.sharedUniforms.uScanZ.value=c,this.sharedUniforms.uOpticalPhase.value=e.opticalPhase,this.sharedUniforms.uWeightGamma.value=h,this.sharedUniforms.uIncoherentMix.value=d,this.ghostVeilLines.visible=a>.01||s>.05||d>.02;let f=.04+(u0-.04)*r;this.sharedUniforms.uPockelsY.value=f,this.pockelsGroup.visible=r>.008,this.pockelsPlaneMesh.position.y=f,this.pockelsBorder.position.y=f;let p=this.pockelsBorder.material;p.opacity=r*(.28+.5*h),p.color.setHex(h>.25?3462041:6333946),this.pockelsBeams.visible=r>.015&&h>.02,this.pockelsForceArrows.visible=r>.015&&h>.02,this.poyntingGroup.visible=n>.01||o>.01||l>.01,this.crossSectionGroup.visible=o>.01,this.ridgelineGroup.visible=l>.01;let g=(c-.5)*Xt;this.scanPlaneGroup.position.z=g,this.scanUpperLine.position.y=f+.02,this.scanUpperLine.material.opacity=r*(.35+.57*h);let v=this.currentInputVector;for(let I=0;I<pr;I++){let S=ct(e.slitAlpha[I]??0,0,1),x=v[I]??0,R=S*Math.min(1.5,Math.abs(x)),k=x>=0,b=S<.02?1976635:k?3718648:16486972,N=k?3718648:16478597,X=S<.02?1978445:k?3044790:11817737,O=.52+R*.92;this.inputCores[I].scale.setScalar(O);let q=this.inputCores[I].material;q.color.setHex(b),q.opacity=S<.02?.22:ct(.4+R*.6,.25,1),this.inputCollars[I].material.color.setHex(X);let $=this.inputStreaks[I].material;$.color.setHex(N),$.opacity=S<.02?0:ct((.12+R*.44)*(.72+.28*(n+s)),0,.72)}let m=this.currentComposed,u=this.currentMeta,E=Math.max(u?.refs.pRef??1,1e-9),M=.34+o*.36+l*1.18,y=-_s+.19;for(let I=0;I<pr;I++){let S=m?m.coherentPowers[I]:0,x=m?m.incoherentPowers[I]:0,R=S*(1-d)+x*d,k=ct(R/E,0,2.2),b=ct(x/E,0,2.2),N=m!==null&&I===m.winnerIndex&&S>1e-6,X=m!==null&&I===m.cancelledIndex&&x>1e-6&&S<.65*x,O=Math.max(.035,k*M),q=Math.max(.035,b*M);this.detectorPillars[I].scale.set(1,O,1),this.detectorCaps[I].position.y=y+O+.022,this.detectorHalos[I].scale.set(1,O,1);let H=this.detectorPillars[I].material;N?(H.color.setHex(3718648),H.opacity=.94):X?(H.color.setHex(12467298),H.opacity=.56+l*.25):(H.color.setHex(3044790),H.opacity=.42+l*.34);let $=this.detectorCaps[I].material;$.color.setHex(N?14742270:X?16622767:8246268),$.opacity=N?.98:.48+l*.34;let oe=this.detectorHalos[I].material;oe.color.setHex(X?16478597:3718648),oe.opacity=N?.24+l*.24:.04+l*.05;let ue=x>1e-6;this.detectorGhostBoxes[I].visible=ue,this.detectorGhostEdges[I].visible=ue,this.detectorGhostBoxes[I].scale.set(1,q,1),this.detectorGhostEdges[I].scale.set(1,q,1);let me=this.detectorGhostBoxes[I].material,Me=this.detectorGhostEdges[I].material,Z=.32+a*.35+o*.28+l*.68;me.opacity=.07*Z,Me.opacity=ct(.46*Z,.16,.72),Me.color.setHex(X?16622767:13358561)}let L=t??p0(e.stageProgress,e.orbitYawOffset??0,e.orbitPitchOffset??0),P=ct(1.42/Math.max(.82,this.camera.aspect),1,1.24),A=L.fov*P;Math.abs(this.camera.fov-A)>.02&&(this.camera.fov=A,this.camera.updateProjectionMatrix()),this.camera.position.set(L.eye[0],L.eye[1],L.eye[2]),this.camera.lookAt(L.target[0],L.target[1],L.target[2]),this.renderer.render(this.scene,this.camera)}destroy(){if(!this.destroyed){this.destroyed=!0,this.t0Tex.dispose(),this.t1Tex.dispose();for(let e of this.disposables)e.dispose();this.disposables.length=0,this.renderer.dispose()}}dispose(){this.destroy()}};var g0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77];function Tt(i,e,t,n,s,r,a,o,l,c){return{x:n+(i-.5)*r+(e-.5)*o,y:s+(i-.5)*a+(e-.5)*l-t*c}}var Eo=class{constructor(e,t){this.kind="canvas2d";this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=g0;this.cachedPolylines=[];this.width=760;this.height=460;this.dpr=1;let n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.canvas=e,this.ctx=n,t&&(this.channelX=t.channelX)}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.channelX=s.channelX),this.cachedPolylines=_r(e,20)}resize(e,t,n){let s=e,r=t;if(s===void 0||r===void 0){let o=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=o.width||this.canvas.width||760,r=o.height||this.canvas.height||460}this.dpr=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2),this.width=Math.max(240,Math.round(s)),this.height=Math.max(180,Math.round(r)),this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr)}sampleField(e,t,n,s){let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e,c=Math.min(r-1,Math.max(0,Math.round(n*(r-1)))),d=Math.min(a-1,Math.max(0,Math.round(s*(a-1))))*r+c<<2,f=o[d],p=o[d+1],g=f*f+p*p,v=Math.max(0,o[d+2]),m=Math.max(0,o[d+3]),u=g-v,E=1e-4*t,M=u>0?ct(u/Math.max(m*m-v,E),0,1):0,y=u<0?ct(-u/Math.max(v,E),0,1):0;return{cohNorm:ct(g/t,0,2.2),incNorm:ct(v/t,0,2.2),interfNorm:M-y,dnScaled:l[d+3]}}render(e,t){let n=this.ctx,s=this.currentComposed,r=this.currentMeta,a=ct(Math.round(e.stageProgress),0,5),o=ct(e.scanZ,0,1),l=ct(e.weightGamma,0,1),c=ct(e.incoherentCompare,0,1),h=Math.max(r?.refs.iRef??1,1e-6),d=Math.max(r?.refs.pRef??1,1e-9),f=760,p=460;n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.fillStyle="#070b14",n.fillRect(0,0,this.width,this.height);let g=Math.min(this.width/f,this.height/p),v=(this.width-f*g)*.5,m=(this.height-p*g)*.5;n.translate(v,m),n.scale(g,g),n.strokeStyle="rgba(148, 184, 224, 0.045)",n.lineWidth=1,n.beginPath();for(let O=32;O<f;O+=32)n.moveTo(O,0),n.lineTo(O,p);for(let O=32;O<p;O+=32)n.moveTo(0,O),n.lineTo(f,O);n.stroke();let u=380,E=a===2?302:258,M=310,y=-78,L=290,P=122,A=a===2?68:92,I=Tt(0,0,0,u,E,M,y,L,P,1),S=Tt(1,0,0,u,E,M,y,L,P,1),x=Tt(1,1,0,u,E,M,y,L,P,1),R=Tt(0,1,0,u,E,M,y,L,P,1),k=26;n.fillStyle="rgba(12, 22, 42, 0.92)",n.beginPath(),n.moveTo(I.x,I.y),n.lineTo(R.x,R.y),n.lineTo(R.x,R.y+k),n.lineTo(I.x,I.y+k),n.closePath(),n.fill(),n.fillStyle="rgba(9, 16, 32, 0.95)",n.beginPath(),n.moveTo(R.x,R.y),n.lineTo(x.x,x.y),n.lineTo(x.x,x.y+k),n.lineTo(R.x,R.y+k),n.closePath(),n.fill(),n.fillStyle="rgba(13, 24, 46, 0.86)",n.beginPath(),n.moveTo(I.x,I.y),n.lineTo(S.x,S.y),n.lineTo(x.x,x.y),n.lineTo(R.x,R.y),n.closePath(),n.fill();for(let O=0;O<8;O++){let q=ct(e.slitAlpha[O]??0,0,1),H=this.currentInputVector[O]??0,$=((this.channelX[O]??0)+1)*.5,oe=Tt($,-.02,0,u,E,M,y,L,P,1),ue=H>=0,me=2.6+q*Math.min(1.3,Math.abs(H))*3.4;n.beginPath(),n.arc(oe.x,oe.y,me,0,Math.PI*2),q<.02?n.fillStyle="rgba(51, 65, 85, 0.45)":n.fillStyle=ue?`rgba(56, 189, 248, ${(.45+.55*q).toFixed(2)})`:`rgba(251, 146, 60, ${(.45+.55*q).toFixed(2)})`,n.fill()}if(!s){n.restore();return}let b=46,N=64;for(let O=0;O<b;O++){let q=O/(b-1),H=Tt(0,q,0,u,E,M,y,L,P,A),$=Tt(1,q,0,u,E,M,y,L,P,A);n.beginPath();for(let me=0;me<N;me++){let Me=me/(N-1),Z=this.sampleField(s,h,Me,q),ee=Z.cohNorm*(1-c)+Z.incNorm*c,ce=Tt(Me,q,ee,u,E,M,y,L,P,A);me===0?n.moveTo(ce.x,ce.y):n.lineTo(ce.x,ce.y)}if(n.lineTo($.x,$.y),n.lineTo(H.x,H.y),n.closePath(),n.fillStyle="rgba(8, 14, 27, 0.84)",n.fill(),(a===3||c>.05)&&O%3===0){n.save(),n.setLineDash([3,3]),n.beginPath();for(let me=0;me<N;me++){let Me=me/(N-1),Z=this.sampleField(s,h,Me,q),ee=Tt(Me,q,Z.incNorm,u,E,M,y,L,P,A);me===0?n.moveTo(ee.x,ee.y):n.lineTo(ee.x,ee.y)}n.strokeStyle="rgba(203, 213, 225, 0.34)",n.lineWidth=.9,n.stroke(),n.restore()}let oe=(a===1||a===3||a===5)&&c<.85,ue=O===0||O===b-1;for(let me=0;me<N-1;me++){let Me=me/(N-1),Z=(me+1)/(N-1),ee=this.sampleField(s,h,Me,q),ce=this.sampleField(s,h,Z,q),he=ee.cohNorm*(1-c)+ee.incNorm*c,Ce=ce.cohNorm*(1-c)+ce.incNorm*c,Fe=Tt(Me,q,he,u,E,M,y,L,P,A),Ie=Tt(Z,q,Ce,u,E,M,y,L,P,A),Pe=(ee.interfNorm+ce.interfNorm)*.5*(1-c),Xe;ue?Xe="#e0f2fe":oe&&Pe>.12?Xe=`rgba(56, 205, 252, ${(.42+.55*Pe).toFixed(2)})`:oe&&Pe<-.12?Xe=`rgba(248, 104, 134, ${(.38+.5*-Pe).toFixed(2)})`:Xe=`rgba(74, 147, 212, ${(.28+.62*q).toFixed(2)})`,n.beginPath(),n.moveTo(Fe.x,Fe.y),n.lineTo(Ie.x,Ie.y),n.strokeStyle=Xe,n.lineWidth=ue?1.8:1.1,n.stroke()}}if(a===0||a===4){let O=a===4?.85:.36;for(let q of this.cachedPolylines){n.beginPath();let H=Math.max(1,Math.floor(q.u.length/40)),$=!1,oe=0,ue=0;for(let Me=0;Me<q.u.length;Me+=H){let Z=q.u[Me],ee=q.v[Me],ce=ct(q.intensity[Me]/h,0,2.2),he=Tt(Z,ee,ce,u,E,M,y,L,P,A);$?n.lineTo(he.x,he.y-2):(n.moveTo(he.x,he.y-2),$=!0),oe+=q.kappa[Me],ue++}let me=ue>0?oe/ue:0;q.inWinnerCatchment&&a===4?(n.strokeStyle=`rgba(224, 248, 255, ${O.toFixed(2)})`,n.lineWidth=1.6):me>=0?(n.strokeStyle=`rgba(103, 232, 249, ${(O*.78).toFixed(2)})`,n.lineWidth=1.05):(n.strokeStyle=`rgba(59, 130, 246, ${(O*.72).toFixed(2)})`,n.lineWidth=1),n.stroke()}}if(a===2){if(l>.02){n.save(),n.strokeStyle=`rgba(52, 211, 153, ${(.36*l).toFixed(2)})`,n.setLineDash([3,4]),n.lineWidth=1;for(let ue=.14;ue<=.88;ue+=.24)for(let me=.14;me<=.88;me+=.24){let Me=Tt(ue,me,0,u,148,M,y,L,P,1),Z=Tt(ue,me,0,u,E,M,y,L,P,1);n.beginPath(),n.moveTo(Me.x,Me.y),n.lineTo(Z.x,Z.y),n.stroke()}n.restore()}let q=Tt(0,0,0,u,148,M,y,L,P,1),H=Tt(1,0,0,u,148,M,y,L,P,1),$=Tt(1,1,0,u,148,M,y,L,P,1),oe=Tt(0,1,0,u,148,M,y,L,P,1);n.fillStyle=`rgba(12, 34, 30, ${(.22+.52*l).toFixed(2)})`,n.strokeStyle=l>.25?`rgba(52, 211, 153, ${(.3+.45*l).toFixed(2)})`:"rgba(96, 165, 250, 0.42)",n.lineWidth=1.4,n.beginPath(),n.moveTo(q.x,q.y),n.lineTo(H.x,H.y),n.lineTo($.x,$.y),n.lineTo(oe.x,oe.y),n.closePath(),n.fill(),n.stroke()}{let O=new Array(N),q=new Array(N);for(let H=0;H<N;H++){let $=H/(N-1),oe=this.sampleField(s,h,$,o);O[H]=Tt($,o,oe.cohNorm,u,E,M,y,L,P,A),q[H]=Tt($,o,oe.incNorm,u,E,M,y,L,P,A)}for(let H=0;H<N-1;H++){let $=O[H].y+O[H+1].y<q[H].y+q[H+1].y;n.beginPath(),n.moveTo(O[H].x,O[H].y),n.lineTo(O[H+1].x,O[H+1].y),n.lineTo(q[H+1].x,q[H+1].y),n.lineTo(q[H].x,q[H].y),n.closePath(),n.fillStyle=$?"rgba(56, 189, 248, 0.28)":"rgba(251, 113, 133, 0.30)",n.fill()}n.save(),n.setLineDash([4,4]),n.beginPath();for(let H=0;H<N;H++)H===0?n.moveTo(q[H].x,q[H].y):n.lineTo(q[H].x,q[H].y);n.strokeStyle="rgba(226, 232, 240, 0.78)",n.lineWidth=1.4,n.stroke(),n.restore(),n.beginPath();for(let H=0;H<N;H++)H===0?n.moveTo(O[H].x,O[H].y):n.lineTo(O[H].x,O[H].y);n.strokeStyle="#bae6fd",n.lineWidth=2.1,n.stroke()}let X=a===5?92:a===4?52:34;for(let O=0;O<8;O++){let q=((this.channelX[O]??0)+1)*.5,H=Tt(q,1.05,0,u,E,M,y,L,P,1),$=s.coherentPowers[O],oe=s.incoherentPowers[O],ue=$*(1-c)+oe*c,me=Math.max(3,ct(ue/d,0,2.2)*X),Me=Math.max(3,ct(oe/d,0,2.2)*X),Z=O===s.winnerIndex&&$>1e-6,ee=O===s.cancelledIndex&&oe>1e-6&&$<.65*oe,ce=11;n.fillStyle=Z?"rgba(56, 189, 248, 0.92)":ee?"rgba(190, 60, 98, 0.75)":"rgba(46, 117, 182, 0.65)",n.fillRect(H.x-ce*.5,H.y-me,ce,me),oe>1e-6&&(n.strokeStyle=ee?"rgba(253, 164, 175, 0.78)":"rgba(203, 213, 225, 0.68)",n.lineWidth=1.1,n.strokeRect(H.x-15*.5,H.y-Me,15,Me))}n.strokeStyle="rgba(147, 197, 253, 0.45)",n.lineWidth=1.25,n.beginPath(),n.moveTo(I.x,I.y),n.lineTo(S.x,S.y),n.lineTo(x.x,x.y),n.lineTo(R.x,R.y),n.closePath(),n.stroke(),n.restore()}destroy(){this.cachedPolylines=[]}dispose(){this.destroy()}};var v0="http://www.w3.org/2000/svg";function Qt(i,e){let t=document.createElementNS(v0,i);for(let[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function nc(i){let e=i*100;return e<.05?"0%":e<1?"<1%":e<10?`${e.toFixed(1)}%`:`${Math.round(e)}%`}function x0(i){return!Number.isFinite(i)||i<=0?"0.0\xD7":i>=100?`${Math.round(i)}\xD7`:`${i.toFixed(1)}\xD7`}var To=class{constructor(e,t,n){this.modalityPresetButtons=[];this.modalitySlitElements=[];this.modalityAudioBands=[];this.modalityLlmBlankEl=null;this.slitButtons=[];this.slitFillBars=[];this.slitPolarityEls=[];this.slitAlphaBars=[];this.matrixColHeaders=[];this.matrixCells=[];this.logitRows=[];this.logitLabels=[];this.logitCohFills=[];this.logitIncOutlines=[];this.logitRefTicks=[];this.logitValues=[];this.lastModalityKey="";this.lastMatrixScenarioKey="";this.lastActiveScanCol=-1;this.lastComposedRef=null;this.lastSlitMaskKey="";this.lastIncohHeld=!1;this.lastRenderedIncohMode=!1;this.lastRenderedGammaBucket=-1;this.lastGammaOn=-1;this.lastRampPlaying=!1;this.lastRampOrder="";this.cleanupFns=[];this.els=e,this.physics=t,this.callbacks=n;let s=e.railContainer;s.innerHTML="";let r=document.createElement("div");r.className="ls-hud-module ls-hud-modality",r.innerHTML=`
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
    `,this.activeSlitsBadgeEl=a.querySelector('[data-role="active-slits-badge"]');let o=a.querySelector('[data-role="slit-grid"]');this.playRampBtn=a.querySelector('[data-role="play-ramp"]'),this.rampSlider=a.querySelector('[data-role="ramp-slider"]'),this.rampReadoutEl=a.querySelector('[data-role="ramp-val"]'),this.rampOrderBtn=a.querySelector('[data-role="ramp-order"]'),this.gammaToggleBtn=a.querySelector('[data-role="gamma-toggle"]'),this.gammaToggleValEl=a.querySelector('[data-role="gamma-val"]'),this.incohHoldBtn=a.querySelector('[data-role="incoh-hold"]');for(let A=0;A<8;A++){let I=document.createElement("button");I.type="button",I.className="ls-slit-chip",I.setAttribute("role","switch"),I.setAttribute("aria-checked","false"),I.setAttribute("aria-label",`Toggle Slit S${A+1} (double-click to solo)`),I.dataset.slit=String(A);let S=document.createElement("span");S.className="ls-slit-fill",S.setAttribute("aria-hidden","true");let x=document.createElement("span");x.className="ls-slit-pol",x.textContent="+";let R=document.createElement("span");R.className="ls-slit-lbl",R.textContent=`S${A+1}`;let k=document.createElement("span");k.className="ls-slit-alpha",k.setAttribute("aria-hidden","true"),I.appendChild(S),I.appendChild(x),I.appendChild(R),I.appendChild(k),o.appendChild(I),this.slitButtons.push(I),this.slitFillBars.push(S),this.slitPolarityEls.push(x),this.slitAlphaBars.push(k);let b=0,N=!1,X=()=>{b&&(window.clearTimeout(b),b=0)},O=$=>{$.pointerType==="mouse"&&$.button!==0||(N=!1,X(),b=window.setTimeout(()=>{b=0,N=!0,this.callbacks.onSoloSlit(A)},420))},q=()=>{if(N){N=!1;return}this.callbacks.onToggleSlit(A)},H=$=>{$.preventDefault(),X(),this.callbacks.onSoloSlit(A)};I.addEventListener("pointerdown",O),I.addEventListener("pointerup",X),I.addEventListener("pointercancel",X),I.addEventListener("pointerleave",X),I.addEventListener("click",q),I.addEventListener("dblclick",H),this.cleanupFns.push(()=>{X(),I.removeEventListener("pointerdown",O),I.removeEventListener("pointerup",X),I.removeEventListener("pointercancel",X),I.removeEventListener("pointerleave",X),I.removeEventListener("click",q),I.removeEventListener("dblclick",H)})}let l=()=>this.callbacks.onTogglePlayRamp(),c=()=>{this.callbacks.onRampChange(parseFloat(this.rampSlider.value))},h=()=>this.callbacks.onToggleRampOrder(),d=()=>this.callbacks.onToggleWeightGamma(),f=A=>{A!==this.lastIncohHeld&&(this.lastIncohHeld=A,this.incohHoldBtn.classList.toggle("is-held",A),this.incohHoldBtn.setAttribute("aria-pressed",A?"true":"false"),this.callbacks.onIncoherentHoldChange(A))},p=A=>{if(!(A.pointerType==="mouse"&&A.button!==0)){try{this.incohHoldBtn.setPointerCapture(A.pointerId)}catch{}f(!0)}},g=()=>f(!1),v=A=>{(A.code==="Space"||A.code==="Enter")&&(A.preventDefault(),f(!0))},m=A=>{(A.code==="Space"||A.code==="Enter")&&(A.preventDefault(),f(!1))};this.playRampBtn.addEventListener("click",l),this.rampSlider.addEventListener("input",c),this.rampOrderBtn.addEventListener("click",h),this.gammaToggleBtn.addEventListener("click",d),this.incohHoldBtn.addEventListener("pointerdown",p),this.incohHoldBtn.addEventListener("pointerup",g),this.incohHoldBtn.addEventListener("pointercancel",g),this.incohHoldBtn.addEventListener("lostpointercapture",g),this.incohHoldBtn.addEventListener("blur",g),this.incohHoldBtn.addEventListener("keydown",v),this.incohHoldBtn.addEventListener("keyup",m),this.cleanupFns.push(()=>{this.playRampBtn.removeEventListener("click",l),this.rampSlider.removeEventListener("input",c),this.rampOrderBtn.removeEventListener("click",h),this.gammaToggleBtn.removeEventListener("click",d),this.incohHoldBtn.removeEventListener("pointerdown",p),this.incohHoldBtn.removeEventListener("pointerup",g),this.incohHoldBtn.removeEventListener("pointercancel",g),this.incohHoldBtn.removeEventListener("lostpointercapture",g),this.incohHoldBtn.removeEventListener("blur",g),this.incohHoldBtn.removeEventListener("keydown",v),this.incohHoldBtn.removeEventListener("keyup",m)});let u=document.createElement("div");u.className="ls-hud-module ls-hud-matrix",u.innerHTML=`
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
    `,this.matrixScanStageEl=u.querySelector('[data-role="scan-stage"]'),this.matrixLayerTagEl=u.querySelector('[data-role="layer-tag"]');let E=u.querySelector('[data-role="col-heads"]');this.matrixGridEl=u.querySelector('[data-role="matrix-grid"]');for(let A=0;A<8;A++){let I=document.createElement("span");I.className="ls-matrix-ch",I.textContent=`S${A+1}`,E.appendChild(I),this.matrixColHeaders.push(I)}for(let A=0;A<8;A++){let I=[];for(let S=0;S<8;S++){let x=document.createElement("span");x.className="ls-matrix-cell",this.matrixGridEl.appendChild(x),I.push(x)}this.matrixCells.push(I)}let M=document.createElement("div");M.className="ls-hud-module ls-hud-phasor",M.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">PHASOR WALK \u03A3 \u03B1\u2098x\u0302\u2098M\u2C7C\u2098</span>
        <span class="ls-hud-fidelity" data-role="phasor-gain">\u0393 1.0\xD7</span>
      </div>
      <div class="ls-phasor-pair" data-role="phasor-pair"></div>
    `,this.phasorGainBadgeEl=M.querySelector('[data-role="phasor-gain"]');let y=M.querySelector('[data-role="phasor-pair"]');this.phasorWinner=this.buildPhasorCard("WINNER (+)","is-winner"),this.phasorCancelled=this.buildPhasorCard("CANCELLED (\u2212)","is-cancelled"),y.appendChild(this.phasorWinner.labelEl.parentElement.parentElement),y.appendChild(this.phasorCancelled.labelEl.parentElement.parentElement);let L=document.createElement("div");L.className="ls-hud-module ls-hud-logits",L.innerHTML=`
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
    `,this.cosSimBadgeEl=L.querySelector('[data-role="cos-sim"]'),this.topPredictionEl=L.querySelector('[data-role="top-token"]'),this.topPeakPctEl=L.querySelector('[data-role="top-peak"]'),this.metricSlitsEl=L.querySelector('[data-role="hm-slits"]'),this.metricGainEl=L.querySelector('[data-role="hm-gain"]'),this.metricRelocatedEl=L.querySelector('[data-role="hm-reloc"]'),this.metricCosineEl=L.querySelector('[data-role="hm-cos"]');let P=L.querySelector('[data-role="logit-list"]');for(let A=0;A<8;A++){let I=document.createElement("div");I.className="ls-logit-row";let S=document.createElement("span");S.className="ls-logit-lbl",S.textContent=`y${A}`;let x=document.createElement("div");x.className="ls-logit-track";let R=document.createElement("div");R.className="ls-logit-inc",R.title="Incoherent sum P_inc / pRef";let k=document.createElement("div");k.className="ls-logit-fill";let b=document.createElement("div");b.className="ls-logit-ref",b.title="Digital reference |W x\u0302|\xB2",x.appendChild(R),x.appendChild(k),x.appendChild(b);let N=document.createElement("span");N.className="ls-logit-val",N.textContent="0%",I.appendChild(S),I.appendChild(x),I.appendChild(N),P.appendChild(I),this.logitRows.push(I),this.logitLabels.push(S),this.logitCohFills.push(k),this.logitIncOutlines.push(R),this.logitRefTicks.push(b),this.logitValues.push(N)}s.appendChild(r),s.appendChild(a),s.appendChild(u),s.appendChild(M),s.appendChild(L),this.els.pdeFooterEl&&(this.els.pdeFooterEl.textContent=this.physics.pde)}buildPhasorCard(e,t){let n=document.createElement("div");n.className=`ls-phasor-card ${t}`;let s=document.createElement("div");s.className="ls-phasor-head";let r=document.createElement("span");r.className="ls-phasor-lbl",r.textContent=e;let a=document.createElement("span");a.className="ls-phasor-mag",a.textContent="|A|=0.00",s.appendChild(r),s.appendChild(a);let o=Qt("svg",{viewBox:"-1.2 -1.2 2.4 2.4",class:"ls-phasor-svg",role:"img","aria-label":`${e} complex phasor walk`});o.appendChild(Qt("circle",{cx:0,cy:0,r:1,class:"ls-ph-ring"})),o.appendChild(Qt("circle",{cx:0,cy:0,r:.5,class:"ls-ph-ring ls-ph-ring-inner"})),o.appendChild(Qt("line",{x1:-1.12,y1:0,x2:1.12,y2:0,class:"ls-ph-axis"})),o.appendChild(Qt("line",{x1:0,y1:-1.12,x2:0,y2:1.12,class:"ls-ph-axis"}));let l=[],c=[];for(let f=0;f<8;f++){let p=Qt("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-step"}),g=Qt("circle",{cx:0,cy:0,r:.045,class:"ls-ph-dot"});o.appendChild(p),o.appendChild(g),l.push(p),c.push(g)}let h=Qt("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-resultant"}),d=Qt("circle",{cx:0,cy:0,r:.085,class:"ls-ph-res-dot"});return o.appendChild(h),o.appendChild(d),n.appendChild(s),n.appendChild(o),{labelEl:r,magEl:a,stepLines:l,stepDots:c,resLine:h,resDot:d}}renderModalityCard(e,t,n,s){let r=e.modality;this.modalitySlitElements=[],this.modalityAudioBands=[],this.modalityLlmBlankEl=null,this.modalityBodyEl.innerHTML="",this.modalityPresetBarEl.innerHTML="",this.modalityPresetButtons=[],r.kind==="image"?(this.modalityKickerEl.textContent="INPUT \xB7 8\xD78 DIGIT",this.modalitySubEl.textContent="BINARY PHASE MASK",this.modalityNoteEl.textContent=r.subtitle||"",this.renderImageModality(r,t)):r.kind==="audio"?(this.modalityKickerEl.textContent="INPUT \xB7 AUDIO WAVE",this.modalitySubEl.textContent=`${(r.sampleRateHz/1e3).toFixed(1)} kHz \xB7 DCT-II`,this.modalityNoteEl.textContent=r.subtitle||"",this.renderAudioModality(r,t,n)):(this.modalityKickerEl.textContent="INPUT \xB7 LLM PROMPT",this.modalitySubEl.textContent="HADAMARD H\u2088",this.modalityNoteEl.textContent=r.subtitle||"",this.renderLlmModality(r,n,s));let a=r.presetLabels;this.modalityPresetBarEl.className=a.length>=6?"ls-preset-bar is-grid":"ls-preset-bar is-row",a.forEach((o,l)=>{let c=document.createElement("button");c.type="button",c.className=`ls-preset-btn${l===t?" is-active":""}`,c.setAttribute("aria-pressed",l===t?"true":"false"),c.textContent=o,c.addEventListener("click",()=>{this.callbacks.onSelectInputPreset(l)}),this.modalityPresetBarEl.appendChild(c),this.modalityPresetButtons.push(c)})}renderImageModality(e,t){let n=Ee(t,0,Math.max(0,e.glyphs.length-1)),s=e.glyphs[n]??[],r=document.createElement("div");r.className="ls-digit-wrap";let a=document.createElement("div");a.className="ls-digit-grid",a.setAttribute("role","img"),a.setAttribute("aria-label",`8 by 8 handwritten digit ${e.presetLabels[n]??n} encoded into slits S1 through S8`);for(let l=0;l<8;l++){let c=document.createElement("div");c.className="ls-digit-row",c.dataset.slitRow=String(l),c.title=`Row ${l+1} \u2192 Slit S${l+1} (click to toggle)`,c.addEventListener("click",()=>this.callbacks.onToggleSlit(l));let h=document.createElement("span");h.className="ls-digit-rowtag",h.textContent=`S${l+1}`,c.appendChild(h);let d=s[l]??"........";for(let f=0;f<8;f++){let p=d[f]==="#",g=e.phaseMask[l]?.[f]??1,v=document.createElement("span");v.className=p?g>=0?"ls-digit-px is-lit is-pos":"ls-digit-px is-lit is-neg":"ls-digit-px",c.appendChild(v)}a.appendChild(c),this.modalitySlitElements.push(c)}let o=document.createElement("div");o.className="ls-digit-legend",o.innerHTML=`
      <div class="ls-digit-readout">
        <span class="ls-digit-badge">DIGIT ${e.presetLabels[n]??n}</span>
        <span class="ls-digit-note">Row r \u2192 Slit S<sub>r+1</sub></span>
      </div>
      <div class="ls-digit-signs">
        <span><i class="ls-sign-pos"></i>+mask</span>
        <span><i class="ls-sign-neg"></i>&minus;mask</span>
      </div>
    `,r.appendChild(a),r.appendChild(o),this.modalityBodyEl.appendChild(r)}renderAudioModality(e,t,n){let s=Ee(t,0,Math.max(0,e.presetWaveforms.length-1)),r=e.presetWaveforms[s]??[],a=Math.max(1,r.length),o=Math.max(.15,...r.map(v=>Math.abs(v))),l=256,c=66,h=30,d=22,f=Qt("svg",{viewBox:`0 0 ${l} ${c}`,class:"ls-audio-svg",role:"img","aria-label":`64-sample audio waveform ${e.presetLabels[s]??""} split into 8 slit bands`}),p=l/8;for(let v=0;v<8;v++){let m=(n[v]??0)>=0?"is-pos":"is-neg",u=Qt("rect",{x:(v*p+.8).toFixed(2),y:2,width:(p-1.6).toFixed(2),height:c-14,rx:2,class:`ls-audio-band ${m}`});u.addEventListener("click",()=>this.callbacks.onToggleSlit(v)),f.appendChild(u),this.modalityAudioBands.push(u);let E=Qt("text",{x:((v+.5)*p).toFixed(1),y:c-2,"text-anchor":"middle",class:"ls-audio-band-lbl"});E.textContent=`S${v+1}`,f.appendChild(E)}f.appendChild(Qt("line",{x1:0,y1:h,x2:l,y2:h,class:"ls-audio-zero"}));let g=[];for(let v=0;v<a;v++){let m=(v+.5)/a*l,u=h-r[v]/o*d;g.push(`${m.toFixed(1)},${u.toFixed(1)}`)}f.appendChild(Qt("polyline",{points:g.join(" "),class:"ls-audio-wave"})),this.modalityBodyEl.appendChild(f)}renderLlmModality(e,t,n){let s=document.createElement("div");s.className="ls-llm-prompt";let r=document.createElement("span");r.className="ls-llm-prefix",r.textContent=e.promptPrefix;let a=document.createElement("span");a.className="ls-llm-blank",a.textContent=`[ ${n||e.promptBlank} ]`,this.modalityLlmBlankEl=a,s.appendChild(r),s.appendChild(a),this.modalityBodyEl.appendChild(s);let o=document.createElement("div");o.className="ls-llm-features";let l=Math.max(.15,...t.map(c=>Math.abs(c)));for(let c=0;c<8;c++){let h=t[c]??0,d=document.createElement("div");d.className=`ls-llm-feat ${h>=0?"is-pos":"is-neg"}`,d.title=`S${c+1}: ${e.featureNames[c]??`f${c}`} (${h>=0?"+":""}${h.toFixed(2)})`,d.addEventListener("click",()=>this.callbacks.onToggleSlit(c));let f=document.createElement("span");f.className="ls-llm-fname",f.textContent=`${c+1}\xB7${e.featureNames[c]??`f${c}`}`;let p=document.createElement("span");p.className="ls-llm-fbar-wrap";let g=document.createElement("span");g.className="ls-llm-fbar",g.style.width=`${Math.round(Ee(Math.abs(h)/l,.08,1)*100)}%`,p.appendChild(g),d.appendChild(f),d.appendChild(p),o.appendChild(d),this.modalitySlitElements.push(d)}this.modalityBodyEl.appendChild(o)}updatePhasorPlot(e,t,n,s,r,a){let o=0,l=0;for(let f=0;f<8;f++){let p=n[f]??0,g=s[f]??0,v=Math.hypot(p,g),m=o+p,u=l+g,E=e.stepLines[f],M=e.stepDots[f];if(v>1e-5){let y=Ee(o*a,-1.12,1.12),L=Ee(-l*a,-1.12,1.12),P=Ee(m*a,-1.12,1.12),A=Ee(-u*a,-1.12,1.12);E.setAttribute("x1",y.toFixed(3)),E.setAttribute("y1",L.toFixed(3)),E.setAttribute("x2",P.toFixed(3)),E.setAttribute("y2",A.toFixed(3)),E.setAttribute("class",(r[f]??0)>=0?"ls-ph-step is-pos":"ls-ph-step is-neg"),E.style.display="",M.setAttribute("cx",P.toFixed(3)),M.setAttribute("cy",A.toFixed(3)),M.setAttribute("class",(r[f]??0)>=0?"ls-ph-dot is-pos":"ls-ph-dot is-neg"),M.style.display=""}else E.style.display="none",M.style.display="none";o=m,l=u}let c=Math.hypot(o,l),h=Ee(o*a,-1.12,1.12),d=Ee(-l*a,-1.12,1.12);e.resLine.setAttribute("x2",h.toFixed(3)),e.resLine.setAttribute("y2",d.toFixed(3)),e.resDot.setAttribute("cx",h.toFixed(3)),e.resDot.setAttribute("cy",d.toFixed(3)),e.labelEl.textContent=t,e.magEl.textContent=`|A|=${c.toFixed(2)}`}update(e){let{state:t,meta:n,composed:s,inputVector:r,rampValue:a,rampPlaying:o}=e,l=Ee(t.scanZ,0,1),c=l*this.physics.slabLengthMm,h=Wi(t.stageProgress),d=Ee(s.winnerIndex,0,7),f=Ee(s.cancelledIndex,0,7),p=n.outputLabels[d]??`y${d}`,g=n.outputLabels[f]??`y${f}`;this.els.badgeEl&&(this.els.badgeEl.textContent=jn[h].topologyBadge),this.els.zScanOverlayEl&&(this.els.zScanOverlayEl.textContent=`z-scan: ${c.toFixed(2)} / ${this.physics.slabLengthMm.toFixed(1)} mm`);let v=Ee(Math.floor(l*8),0,7);this.matrixScanStageEl.textContent=`z=${c.toFixed(2)}mm \xB7 col ${v+1}`;let m=`${n.id}:${t.inputPresetIndex}`;m!==this.lastModalityKey?(this.lastModalityKey=m,this.renderModalityCard(n,t.inputPresetIndex,r,p)):this.modalityLlmBlankEl&&n.modality.kind==="llm"&&(this.modalityLlmBlankEl.textContent=`[ ${p} ]`);let u=Math.max(.15,...r.map(k=>Math.abs(k))),E=[],M=0;for(let k=0;k<8;k++){let b=Ee(t.slitAlpha[k]??0,0,1),N=r[k]??0,X=b>.12;X&&M++,E.push(`${Math.round(b*20)}:${N>=0?"+":"-"}`);let O=this.slitButtons[k];O.classList.toggle("is-on",X),O.classList.toggle("is-pos",N>=0),O.classList.toggle("is-neg",N<0),O.setAttribute("aria-checked",X?"true":"false");let q=Math.round(Ee(Math.abs(N)/u,.08,1)*100);this.slitFillBars[k].style.height=`${q}%`,this.slitPolarityEls[k].textContent=N>=0?"+":"\u2212",this.slitAlphaBars[k].style.transform=`scaleX(${b.toFixed(3)})`}let y=`${M}/8 ON`;this.activeSlitsBadgeEl.textContent=y;let L=`${m}|${E.join(",")}`;if(L!==this.lastSlitMaskKey){this.lastSlitMaskKey=L;for(let k=0;k<8;k++){let b=(t.slitAlpha[k]??0)>.12;this.modalitySlitElements[k]?.classList.toggle("is-slit-on",b),this.modalitySlitElements[k]?.classList.toggle("is-slit-off",!b),this.modalityAudioBands[k]?.classList.toggle("is-slit-on",b),this.modalityAudioBands[k]?.classList.toggle("is-slit-off",!b),this.matrixColHeaders[k]?.classList.toggle("is-slit-on",b),this.matrixColHeaders[k]?.classList.toggle("is-slit-off",!b);for(let N=0;N<8;N++)this.matrixCells[N][k]?.classList.toggle("is-slit-muted",!b)}}let P=Ee(a,0,8).toFixed(2);document.activeElement!==this.rampSlider&&this.rampSlider.value!==P&&(this.rampSlider.value=P),this.rampReadoutEl.textContent=Math.abs(a-Math.round(a))<.05?`${Math.round(a)}/8`:`${a.toFixed(1)}/8`,o!==this.lastRampPlaying&&(this.lastRampPlaying=o,this.playRampBtn.classList.toggle("is-active",o),this.playRampBtn.setAttribute("aria-pressed",o?"true":"false"),this.playRampBtn.textContent=o?"Stop":"Play 1\u21928"),t.rampOrder!==this.lastRampOrder&&(this.lastRampOrder=t.rampOrder,this.rampOrderBtn.textContent=t.rampOrder==="center"?"Center":"L\u2192R");let A=Ee(t.weightGamma,0,1),I=Math.round(A*100);if(I!==this.lastGammaOn){this.lastGammaOn=I;let k=A>=.5;this.gammaToggleBtn.classList.toggle("is-compiled",k),this.gammaToggleBtn.setAttribute("aria-checked",k?"true":"false"),A<.02?this.gammaToggleValEl.textContent="Blank (\u03B3=0)":A>.98?this.gammaToggleValEl.textContent="Compiled (\u03B3=1)":this.gammaToggleValEl.textContent=`Weights \u03B3=${A.toFixed(2)}`,this.matrixGridEl.classList.toggle("is-blank-slab",A<.08)}let S=`${n.id}`;if(S!==this.lastMatrixScenarioKey){this.lastMatrixScenarioKey=S,this.matrixLayerTagEl.textContent=`${n.categoryTag} \xB7 ${n.layerTag}`;let k=.01;for(let b=0;b<8;b++)for(let N=0;N<8;N++)k=Math.max(k,Math.abs(n.weightMatrix[b]?.[N]??0));for(let b=0;b<8;b++)for(let N=0;N<8;N++){let X=n.weightMatrix[b]?.[N]??0,O=Ee(Math.abs(X)/k,0,1),q=this.matrixCells[b][N],H=(.14+O*.84).toFixed(2);q.style.backgroundColor=X>=0?`rgba(52, 211, 153, ${H})`:`rgba(251, 113, 133, ${H})`,q.title=`W[${n.outputLabels[b]??b}, S${N+1}] = ${X>=0?"+":""}${X.toFixed(3)}`}}if(v!==this.lastActiveScanCol){if(this.lastActiveScanCol>=0){this.matrixColHeaders[this.lastActiveScanCol]?.classList.remove("is-scan");for(let k=0;k<8;k++)this.matrixCells[k][this.lastActiveScanCol]?.classList.remove("is-scan")}this.matrixColHeaders[v]?.classList.add("is-scan");for(let k=0;k<8;k++)this.matrixCells[k][v]?.classList.add("is-scan");this.lastActiveScanCol=v}let x=t.incoherentCompare>.5,R=A>.15?1:0;if(s!==this.lastComposedRef||x!==this.lastRenderedIncohMode||R!==this.lastRenderedGammaBucket){this.lastComposedRef=s,this.lastRenderedIncohMode=x,this.lastRenderedGammaBucket=R;let k=s.phasorsRe[d]??new Float64Array(8),b=s.phasorsIm[d]??new Float64Array(8),N=s.phasorsRe[f]??new Float64Array(8),X=s.phasorsIm[f]??new Float64Array(8),O=.2;for(let ee of[[k,b],[N,X]]){let ce=0,he=0;for(let Ce=0;Ce<8;Ce++)ce+=ee[0][Ce]??0,he+=ee[1][Ce]??0,O=Math.max(O,Math.hypot(ce,he))}let q=1/(O*1.12);this.updatePhasorPlot(this.phasorWinner,`WIN \xB7 ${p}`,k,b,r,q),this.updatePhasorPlot(this.phasorCancelled,`CANCEL \xB7 ${g}`,N,X,r,q);let H=x0(s.winnerCoherentGain);this.phasorGainBadgeEl.textContent=`\u0393 ${H}`;let $=Math.max(n.refs.pRef,1e-6),oe=Math.max(...n.targetPowers,1e-6),ue=Ee((x?s.incoherentPowers[d]:s.coherentPowers[d])/$,0,1.25);this.topPredictionEl.textContent=M===0?"\u2014":`"${p}"`,this.topPeakPctEl.textContent=x?`${nc(ue)} inc`:`${nc(ue)} pk`;for(let ee=0;ee<8;ee++){let ce=Ee((s.coherentPowers[ee]??0)/$,0,1.15),he=Ee((s.incoherentPowers[ee]??0)/$,0,1.15),Ce=Ee((s.digitalRefPowers[ee]??0)/oe,0,1),Fe=x?he:ce,Ie=M>0&&ee===d;this.logitRows[ee].classList.toggle("is-top",Ie),this.logitRows[ee].classList.toggle("is-incoh-mode",x),this.logitLabels[ee].textContent=n.outputLabels[ee]??`y${ee}`,this.logitCohFills[ee].style.width=`${Ee(Fe*100,Fe>1e-4?1.5:0,100).toFixed(1)}%`,this.logitIncOutlines[ee].style.width=`${Ee(he*100,he>1e-4?1.5:0,100).toFixed(1)}%`,this.logitRefTicks[ee].style.left=`${Ee(Ce*100,0,99).toFixed(1)}%`,this.logitRefTicks[ee].style.opacity=A>.15?"0.92":"0.28",this.logitValues[ee].textContent=nc(Fe)}let me=Ee(s.cosineVsDigital,0,1),Me=Ee(s.relocatedFractionM*100,0,200),Z=`${s.activeSlitCount}/8`;this.cosSimBadgeEl.textContent=`cos ${me.toFixed(3)}`,this.metricSlitsEl.textContent=Z,this.metricGainEl.textContent=H,this.metricRelocatedEl.textContent=`${Me.toFixed(1)}%`,this.metricCosineEl.textContent=me.toFixed(3),this.els.slitsFooterEl&&(this.els.slitsFooterEl.textContent=Z),this.els.gainFooterEl&&(this.els.gainFooterEl.textContent=H),this.els.relocatedFooterEl&&(this.els.relocatedFooterEl.textContent=`${Me.toFixed(1)}%`),this.els.fidelityFooterEl&&(this.els.fidelityFooterEl.textContent=`${(me*100).toFixed(1)}%`),this.els.latencyFooterEl&&(this.els.latencyFooterEl.textContent=`${n.metrics.opticalLatencyPs.toFixed(1)} ps`)}}destroy(){for(let e of this.cleanupFns)e();this.cleanupFns.length=0}};function Bn(i){return[Ee(i?.[0]??0,0,1),Ee(i?.[1]??0,0,1),Ee(i?.[2]??0,0,1),Ee(i?.[3]??0,0,1),Ee(i?.[4]??0,0,1),Ee(i?.[5]??0,0,1),Ee(i?.[6]??0,0,1),Ee(i?.[7]??0,0,1)]}function mr(i,e){let t=i.modality.presetInputs;if(t.length===0)return i.inputVector;let n=Ee(Math.round(e),0,t.length-1);return t[n]??i.inputVector}function zi(i){let e=0;for(let t=0;t<8;t++)e+=Ee(i[t]??0,0,1);return e}function y0(i){let e=Ee(i,0,1)*7,t=Math.floor(e),n=e-t,s=Nt(.18,.88,n);return Ee(1+t+s,1,8)}function fu(i,e,t=!1){if(!t)try{return{engine:new bo(i,e),kind:"webgl"}}catch(s){console.warn("[AsphericLightSurface] WebGL unavailable, falling back to Canvas2D:",s instanceof Error?s.message:String(s))}return{engine:new Eo(i,e),kind:"canvas2d"}}function ic(){let i=Qn(0);return{stageProgress:0,scenarioIndex:0,inputPresetIndex:4,slitAlpha:Bn(i.slitAlpha),weightGamma:i.weightGamma,incoherentCompare:0,rampOrder:"lr",scanZ:.28,opticalPhase:.4,orbitYawOffset:0,orbitPitchOffset:0}}var zt=null;async function _0(i,e={}){let t=e.bakedBasePath,n=await Po(t),s=xr(n.physics),r=yr(n.physics.nx,n.physics.nz),a=new Map;await Promise.all(n.scenarios.map(async(v,m)=>{let u=await Lo(n,m,t);a.set(m,u)}));let{engine:o,kind:l}=fu(i,n.physics,e.preferCanvas2D),c=n.scenarios[0];if(!c)throw new Error("Light Surface manifest contains no scenarios");let h={...ic(),inputPresetIndex:c.modality.defaultPresetIndex},d=null,f="",p=()=>{let v=n.scenarios.length;if(v===0)return;let m=(h.scenarioIndex%v+v)%v,u=n.scenarios[m],E=a.get(m);if(!E)return;let M=mr(u,h.inputPresetIndex),y=[m,h.inputPresetIndex,Math.round(h.weightGamma*1e3),...h.slitAlpha.map(L=>Math.round(L*1e3))].join("|");(y!==f||!d)&&(f=y,d=Uo(E,s,n.physics,u,M,h.slitAlpha,h.weightGamma,r),o.updateComposed(d,u,M,n.physics)),o.resize(),o.render(h)};p();let g={setStage(v){h.stageProgress=Ee(v,0,xn);let m=Qn(h.stageProgress);h.slitAlpha=Bn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setStageProgress(v){h.stageProgress=Ee(v,0,xn);let m=Qn(h.stageProgress);h.slitAlpha=Bn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setScenario(v){let m=n.scenarios.length;h.scenarioIndex=(v%m+m)%m,h.inputPresetIndex=n.scenarios[h.scenarioIndex]?.modality.defaultPresetIndex??0,p()},setInputPreset(v){let m=n.scenarios[h.scenarioIndex],u=Math.max(0,(m?.modality.presetInputs.length??1)-1);h.inputPresetIndex=Ee(Math.round(v),0,u),p()},setSlitAlpha(v){h.slitAlpha=Bn(v),p()},setWeightGamma(v){h.weightGamma=Ee(v,0,1),p()},setIncoherentCompare(v){h.incoherentCompare=Ee(v,0,1),p()},setAutoTour(){},renderDeterministic(v){let m=n.scenarios.length;h.stageProgress=Ee(v.stageProgress,0,xn),h.scenarioIndex=(v.scenarioIndex%m+m)%m;let u=n.scenarios[h.scenarioIndex],E=Math.max(0,(u?.modality.presetInputs.length??1)-1);h.inputPresetIndex=Ee(Math.round(v.inputPresetIndex),0,E),h.slitAlpha=Bn(v.slitAlpha),h.weightGamma=Ee(v.weightGamma,0,1),h.incoherentCompare=Ee(v.incoherentCompare,0,1),h.rampOrder=v.rampOrder==="center"?"center":"lr",h.scanZ=Ee(v.scanZ,0,1),h.opticalPhase=v.opticalPhase,h.orbitYawOffset=v.orbitYawOffset??0,h.orbitPitchOffset=v.orbitPitchOffset??0,p()},getState(){return{...h,slitAlpha:Bn(h.slitAlpha),activeStage:Wi(h.stageProgress),renderer:l}},destroy(){o.destroy()}};return zt=g,g}async function pu(i="#light-surface-root",e={}){let t=typeof i=="string"?document.querySelector(i):i;if(!t)throw new Error(`Light Surface mount root not found: ${String(i)}`);let n=t.querySelector('[data-ls="canvas"]'),s=t.querySelector('[data-ls="hud-rail"]');if(!n||!s)throw new Error('Light Surface markup missing [data-ls="canvas"] or [data-ls="hud-rail"]');let r=e.bakedBasePath,a=await Po(r),o=xr(a.physics),l=yr(a.physics.nx,a.physics.nz),c=new Map,h=new Map,d=w=>{let U=c.get(w);if(U)return Promise.resolve(U);let D=h.get(w);if(D)return D;let F=Lo(a,w,r).then(Y=>(c.set(w,Y),Y));return h.set(w,F),F};await d(0);for(let w=1;w<a.scenarios.length;w++)d(w);let{engine:f,kind:p}=fu(n,a.physics,e.preferCanvas2D),g=t.querySelector('[data-ls="topology-badge"]'),v=t.querySelector('[data-ls="z-scan-overlay"]'),m=t.querySelector('[data-ls="footer-pde"]'),u=t.querySelector('[data-ls="footer-slits"]'),E=t.querySelector('[data-ls="footer-gain"]'),M=t.querySelector('[data-ls="footer-relocated"]'),y=t.querySelector('[data-ls="footer-fidelity"]'),L=t.querySelector('[data-ls="footer-latency"]'),P=t.querySelector('[data-ls="scenario-bar"]'),A=t.querySelector('[data-ls="stage-steps"], [data-ls="chapter-steps"]'),I=t.querySelector('[data-ls="auto-tour"]'),S=Array.from(t.querySelectorAll("[data-ls-stage], [data-ls-chapter]")),x=t.querySelector('[data-ls="mobile-narrative"]'),R=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,k=a.scenarios[0];if(!k)throw new Error("Light Surface manifest contains no scenarios");let b={...ic(),inputPresetIndex:k.modality.defaultPresetIndex},N=0,X=0,O=0,q=!!e.autoTour,H=0,$=!1,oe=!0,ue=!1,me=0,Me=0,Z=0,ee=0,ce=!1,he=0,Ce=!0,Fe=!1,Ie=0,Pe=zi(b.slitAlpha),Xe=6,ke=Bn(b.slitAlpha),B=Array.from({length:8},(w,U)=>({active:!1,from:b.slitAlpha[U],to:b.slitAlpha[U],elapsed:0,duration:.28})),rt=b.weightGamma,K={active:!1,from:b.weightGamma,to:b.weightGamma,elapsed:0,duration:.32},re=0,se=mr(k,b.inputPresetIndex),de=Array.from(se),ie=Array.from(se),C=Array.from(se),_=1,W=.2,J="idle",j=1,Q=0,Se=null,ve=.22,Ae=.28,qe=null,pe="",Re=()=>window.innerWidth>=1024;function Le(){ce=!0,he=N,q&&ze(!1)}function De(w,U,D=.28){let F=Ee(U,0,1);if(ke[w]=F,R||$){b.slitAlpha[w]=F,B[w].active=!1;return}B[w]={active:!0,from:b.slitAlpha[w],to:F,elapsed:0,duration:D}}function Te(w,U=.32){let D=Ee(w,0,1);if(rt=D,R||$){b.weightGamma=D,K.active=!1;return}K.active=!0,K.from=b.weightGamma,K.to=D,K.elapsed=0,K.duration=U}function Ge(w){for(let U=0;U<8;U++)b.slitAlpha[U]=w[U],ke[U]=w[U],B[U].active=!1;Pe=zi(b.slitAlpha)}function We(w,U=!1){let D=a.scenarios[b.scenarioIndex];if(!D)return;let F=Math.max(0,D.modality.presetInputs.length-1),Y=Ee(Math.round(w),0,F);b.inputPresetIndex=Y;let ne=mr(D,Y);if(U||R||$){de=Array.from(ne),ie=Array.from(ne),C=Array.from(ne),_=W,ht();return}ie=Array.from(de),C=Array.from(ne),_=0}function nt(w){let U=a.scenarios.length;if(U===0)return;let D=(w%U+U)%U;if(d(D),Ve(D),!(D===b.scenarioIndex&&J==="idle")){if(R||$){Se=null,J="idle",j=1,d(D).then(()=>{b.scenarioIndex=D;let F=a.scenarios[D];We(F?.modality.defaultPresetIndex??0,!0),ht()});return}Se=D,J!=="fading-out"&&(J="fading-out",Q=(1-j)*ve)}}function z(w){w&&Le(),Fe=!0,Ie=0,Pe=1,Te(1,.35),Ge(Gi(1,b.rampOrder)),R&&(Fe=!1,Pe=8,Ge(Gi(8,b.rampOrder)),b.weightGamma=1,ht())}function xe(){Fe=!1}let te=new To({railContainer:s,badgeEl:g,zScanOverlayEl:v,pdeFooterEl:m,slitsFooterEl:u,gainFooterEl:E,relocatedFooterEl:M,fidelityFooterEl:y,latencyFooterEl:L},a.physics,{onSelectInputPreset(w){$=!1,We(w)},onToggleSlit(w){$=!1,xe(),Le();let U=ke[w]>.5?0:1;De(w,U,.28),Pe=zi(ke),R&&ht()},onSoloSlit(w){$=!1,xe(),Le();for(let U=0;U<8;U++)De(U,U===w?1:0,.28);Pe=1,R&&ht()},onRampChange(w){$=!1,xe(),Le(),Pe=Ee(w,0,8),Ge(Gi(Pe,b.rampOrder)),ht()},onTogglePlayRamp(){$=!1,Fe?xe():z(!0)},onToggleRampOrder(){$=!1,b.rampOrder=b.rampOrder==="lr"?"center":"lr",(ce||Fe)&&Ge(Gi(Pe,b.rampOrder)),ht()},onToggleWeightGamma(){$=!1,Le();let w=rt>=.5?0:1;Te(w,.32),R&&ht()},onIncoherentHoldChange(w){$=!1,re=w?1:0,R&&(b.incoherentCompare=re,ht())}}),G=[];P&&(P.setAttribute("role","radiogroup"),P.innerHTML="",a.scenarios.forEach((w,U)=>{let D=document.createElement("button");D.type="button",D.className=`ls-pill-btn${U===0?" is-active":""}`,D.setAttribute("role","radio"),D.setAttribute("aria-checked",U===0?"true":"false"),D.dataset.scenario=String(U),D.textContent=w.shortName,P.appendChild(D),G.push(D)}));let ae=[];A&&(A.innerHTML="",jn.forEach((w,U)=>{let D=document.createElement("button");D.type="button",D.className=`ls-step-btn${U===0?" is-active":""}`,D.setAttribute("role","tab"),D.setAttribute("aria-selected",U===0?"true":"false"),D.setAttribute("title",`${w.code} \xB7 ${w.title}`),D.dataset.stage=String(U),D.textContent=w.code,A.appendChild(D),ae.push(D)}));function le(w){if(!x)return;let U=jn[w];x.innerHTML=`
      <div class="ls-card-tag">${U.tag}</div>
      <h3 class="ls-card-title">${U.title}</h3>
      <p class="ls-card-lead">${U.lead}</p>
      <p class="ls-card-body">${U.body}</p>
      <div class="ls-card-formula">
        <span>${U.formulaLabel}</span>
        <code>${U.formulaValue}</code>
      </div>
    `}function ye(w,U=!1){let D=Wi(w);!U&&D===Z||(Z=D,S.forEach(F=>{let Y=F.dataset.lsStage??F.dataset.lsChapter,ne=Number(Y);F.classList.toggle("is-active",ne===D)}),ae.forEach((F,Y)=>{let ne=Y===D;F.classList.toggle("is-active",ne),F.setAttribute("aria-selected",ne?"true":"false")}),le(D))}function Ve(w){G.forEach((U,D)=>{let F=D===w;U.classList.toggle("is-active",F),U.setAttribute("aria-checked",F?"true":"false")})}function ze(w){q=w,I&&(I.classList.toggle("is-active",w),I.setAttribute("aria-pressed",w?"true":"false"),I.textContent=w?"Tour: On":"Auto-Tour"),w&&(ce=!1,xe(),H=b.stageProgress*5.4)}function ge(w,U=!1,D=!1){let F=Ee(w,0,xn);if(ze(!1),ce=!1,xe(),N=F,F<5&&(Ce=!0),U||R){b.stageProgress=F;let Y=Qn(F);Ge(Y.slitAlpha),b.weightGamma=Y.weightGamma,rt=Y.weightGamma,K.active=!1}if(D&&Re()){let Y=S.find(ne=>Number(ne.dataset.lsStage??ne.dataset.lsChapter)===F);if(Y){ee=performance.now()+900;let ne=Y.getBoundingClientRect(),fe=window.scrollY+ne.top-window.innerHeight*.34+ne.height*.25;window.scrollTo({top:Math.max(0,fe),behavior:"smooth"})}}ye(F),(U||R)&&ht()}G.forEach((w,U)=>{w.addEventListener("click",()=>{$=!1,nt(U)})}),ae.forEach((w,U)=>{w.addEventListener("click",()=>{$=!1,ge(U,!1,!0)})}),S.forEach(w=>{let U=()=>{$=!1;let D=Number(w.dataset.lsStage??w.dataset.lsChapter);ge(D,!1,!0)};w.addEventListener("click",U),w.addEventListener("keydown",D=>{(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),U())})}),I&&I.addEventListener("click",()=>{$=!1,ze(!q)});let Ne=w=>{if(!oe||$||w.metaKey||w.ctrlKey||w.altKey)return;let U=w.target;if(U&&(U.tagName==="INPUT"||U.tagName==="TEXTAREA"||U.tagName==="SELECT"||U.isContentEditable))return;let D=-1;if(w.code.startsWith("Digit")&&w.code.length===6){let F=Number(w.code.charAt(5));F>=1&&F<=8&&(D=F-1)}else w.key>="1"&&w.key<="8"&&(D=Number(w.key)-1);if(D>=0&&D<8){if(w.preventDefault(),xe(),Le(),w.shiftKey){for(let F=0;F<8;F++)De(F,F===D?1:0,.28);Pe=1}else{let F=ke[D]>.5?0:1;De(D,F,.28),Pe=zi(ke)}R&&ht()}};window.addEventListener("keydown",Ne);let Ke=!1,dt=0,xt=0,yt=0,qt=0,hn=w=>{if(!(w.button!==0&&w.pointerType==="mouse")){Ke=!0,dt=w.clientX,xt=w.clientY,yt=X,qt=O,n.classList.add("is-dragging");try{n.setPointerCapture(w.pointerId)}catch{}}},pi=w=>{if(!Ke)return;let U=w.clientX-dt,D=w.clientY-xt;X=Ee(yt-U*.0042,-.58,.58),O=Ee(qt+D*.0028,-.26,.34),R&&(b.orbitYawOffset=X,b.orbitPitchOffset=O,ht())},un=w=>{if(Ke){Ke=!1,n.classList.remove("is-dragging");try{n.releasePointerCapture(w.pointerId)}catch{}}},mi=()=>{X=0,O=0,R&&(b.orbitYawOffset=0,b.orbitPitchOffset=0,ht())};n.addEventListener("pointerdown",hn),n.addEventListener("pointermove",pi),n.addEventListener("pointerup",un),n.addEventListener("pointercancel",un),n.addEventListener("dblclick",mi);let En=!1,Kn=()=>{if(En=!1,$||q||!Re()||S.length<2||performance.now()<ee)return;let w=window.innerHeight*.42,U=S.map(F=>{let Y=F.getBoundingClientRect();return Y.top+Y.height*.42}),D=0;if(w<=U[0])D=0;else{let F=U.length-1;if(w>=U[F])D=Math.min(xn,F);else for(let Y=0;Y<F;Y++)if(w>=U[Y]&&w<=U[Y+1]){let ne=Math.max(1,U[Y+1]-U[Y]);D=Y+Ee((w-U[Y])/ne,0,1);break}}N=Ee(D,0,xn),ce&&Math.abs(N-he)>.5&&(ce=!1,xe()),N<4.2&&(Ce=!0)},gi=()=>{En||(En=!0,window.requestAnimationFrame(Kn))};window.addEventListener("scroll",gi,{passive:!0});let Ms=n.parentElement??t,vi=new ResizeObserver(()=>{f.resize(),ht()});vi.observe(Ms);let Vi=new IntersectionObserver(w=>{oe=w[0]?.isIntersecting??!0},{threshold:.02});Vi.observe(t);function ht(){let w=a.scenarios.length;if(w===0)return;let U=(b.scenarioIndex%w+w)%w,D=a.scenarios[U],F=c.get(U);if(!F)return;let Y=[b.slitAlpha[0]*j,b.slitAlpha[1]*j,b.slitAlpha[2]*j,b.slitAlpha[3]*j,b.slitAlpha[4]*j,b.slitAlpha[5]*j,b.slitAlpha[6]*j,b.slitAlpha[7]*j],ne=[U,Math.round(b.weightGamma*1e3),...Y.map(Be=>Math.round(Be*1e3)),...de.map(Be=>Math.round(Be*1e3))].join("|"),fe;ne!==pe||!qe?(pe=ne,fe=Uo(F,o,a.physics,D,de,Y,b.weightGamma,l),qe=fe,f.updateComposed(fe,D,de,a.physics)):fe=qe;let _e=j<.999?{...b,slitAlpha:Y}:b;f.render(_e),te.update({state:_e,meta:D,composed:fe,inputVector:de,rampValue:Pe,rampPlaying:Fe}),ye(b.stageProgress)}le(0),f.resize(),Kn(),b.stageProgress=N;let ft=Qn(b.stageProgress);Ge(ft.slitAlpha),b.weightGamma=ft.weightGamma,rt=ft.weightGamma,ht(),t.setAttribute("data-ls-ready",p);let Jn=w=>{if(ue)return;if(me=window.requestAnimationFrame(Jn),$||!oe){Me=w;return}let U=Me>0?Math.min(.05,(w-Me)*.001):.016;if(Me=w,R)return;if(b.scanZ=(b.scanZ+U*.145)%1,b.opticalPhase+=U*2.15,q){H+=U;let Y=5.4,ne=Y*6,fe=Math.floor((H-U)/ne);if(Math.floor(H/ne)>fe&&a.scenarios.length>1){let Qe=((Se??b.scenarioIndex)+1)%a.scenarios.length;nt(Qe),Ce=!0}let Be=H%ne,He=Math.floor(Be/Y),Ue=Be%Y/Y,$e=Nt(.7,1,Ue);He<5?N=He+$e:N=5*(1-$e)}if(J==="fading-out"){Q+=U;let Y=Ee(Q/ve,0,1);if(j=1-Nt(0,1,Y),Y>=1&&Se!==null&&c.has(Se)){b.scenarioIndex=Se,Se=null;let ne=a.scenarios[b.scenarioIndex];b.inputPresetIndex=ne?.modality.defaultPresetIndex??0;let fe=mr(ne,b.inputPresetIndex);de=Array.from(fe),ie=Array.from(fe),C=Array.from(fe),_=W,J="fading-in",Q=0,j=0}}else if(J==="fading-in"){Q+=U;let Y=Ee(Q/Ae,0,1);j=Nt(0,1,Y),Y>=1&&(j=1,J="idle")}if(_<W){_=Math.min(W,_+U);let Y=Nt(0,1,_/W);for(let ne=0;ne<8;ne++)de[ne]=(ie[ne]??0)+((C[ne]??0)-(ie[ne]??0))*Y}let D=1-Math.exp(-U*8.5);b.stageProgress+=(N-b.stageProgress)*D,b.orbitYawOffset=(b.orbitYawOffset??0)+(X-(b.orbitYawOffset??0))*D,b.orbitPitchOffset=(b.orbitPitchOffset??0)+(O-(b.orbitPitchOffset??0))*D;let F=re>b.incoherentCompare?22:16;if(b.incoherentCompare+=(re-b.incoherentCompare)*(1-Math.exp(-U*F)),Math.abs(re-b.incoherentCompare)<.002&&(b.incoherentCompare=re),!ce&&!Fe&&Ce&&b.stageProgress>=4.72&&(Ce=!1,b.rampOrder="lr",z(!1)),Fe){Ie+=U;let ne=Ee(Ie/(q?4.2:Xe),0,1);Pe=y0(ne);let fe=Gi(Pe,b.rampOrder);for(let _e=0;_e<8;_e++)b.slitAlpha[_e]=fe[_e],ke[_e]=fe[_e],B[_e].active=!1;if(K.active){K.elapsed=Math.min(K.duration,K.elapsed+U);let _e=Nt(0,1,K.elapsed/K.duration);b.weightGamma=K.from+(K.to-K.from)*_e,K.elapsed>=K.duration&&(K.active=!1)}ne>=1&&(Fe=!1,Pe=8,Ge([1,1,1,1,1,1,1,1]))}else if(ce){for(let Y=0;Y<8;Y++){let ne=B[Y];if(ne.active){ne.elapsed=Math.min(ne.duration,ne.elapsed+U);let fe=Nt(0,1,ne.elapsed/ne.duration);b.slitAlpha[Y]=ne.from+(ne.to-ne.from)*fe,ne.elapsed>=ne.duration&&(b.slitAlpha[Y]=ne.to,ne.active=!1)}}if(K.active){K.elapsed=Math.min(K.duration,K.elapsed+U);let Y=Nt(0,1,K.elapsed/K.duration);b.weightGamma=K.from+(K.to-K.from)*Y,K.elapsed>=K.duration&&(b.weightGamma=K.to,K.active=!1)}Pe=zi(b.slitAlpha)}else{let Y=Qn(b.stageProgress),ne=1-Math.exp(-U*11);for(let fe=0;fe<8;fe++)b.slitAlpha[fe]+=(Y.slitAlpha[fe]-b.slitAlpha[fe])*ne,ke[fe]=Y.slitAlpha[fe],B[fe].active=!1;b.weightGamma+=(Y.weightGamma-b.weightGamma)*ne,rt=Y.weightGamma,K.active=!1,Pe=zi(b.slitAlpha)}ht()};R||(me=window.requestAnimationFrame(Jn));let T={setStage(w,U=!1){$=!1,ge(w,U,!1)},setStageProgress(w){$=!1,ze(!1),ce=!1,xe(),N=Ee(w,0,xn),b.stageProgress=N;let U=Qn(b.stageProgress);Ge(U.slitAlpha),b.weightGamma=U.weightGamma,rt=U.weightGamma,ht()},setScenario(w){$=!1,nt(w)},setInputPreset(w){$=!1,We(w)},setSlitAlpha(w){$=!1,xe(),Le();let U=Bn(w);for(let D=0;D<8;D++)De(D,U[D],.28);Pe=zi(U),R&&ht()},setWeightGamma(w){$=!1,Le(),Te(w,.32),R&&ht()},setIncoherentCompare(w){$=!1,re=Ee(w,0,1),R&&(b.incoherentCompare=re,ht())},setAutoTour(w){$=!1,ze(w)},renderDeterministic(w){$=!0,q=!1,Fe=!1,ce=!0,J="idle",j=1,Se=null;let U=a.scenarios.length;b.stageProgress=Ee(w.stageProgress,0,xn),N=b.stageProgress,b.scenarioIndex=(w.scenarioIndex%U+U)%U;let D=a.scenarios[b.scenarioIndex],F=Math.max(0,(D?.modality.presetInputs.length??1)-1);b.inputPresetIndex=Ee(Math.round(w.inputPresetIndex),0,F);let Y=mr(D,b.inputPresetIndex);de=Array.from(Y),ie=Array.from(Y),C=Array.from(Y),_=W,Ge(Bn(w.slitAlpha)),b.weightGamma=Ee(w.weightGamma,0,1),rt=b.weightGamma,K.active=!1,b.incoherentCompare=Ee(w.incoherentCompare,0,1),re=b.incoherentCompare,b.rampOrder=w.rampOrder==="center"?"center":"lr",b.scanZ=Ee(w.scanZ,0,1),b.opticalPhase=w.opticalPhase,b.orbitYawOffset=w.orbitYawOffset??0,b.orbitPitchOffset=w.orbitPitchOffset??0,X=b.orbitYawOffset,O=b.orbitPitchOffset,Ve(b.scenarioIndex),ye(b.stageProgress,!0),f.resize(),c.has(b.scenarioIndex)?ht():d(b.scenarioIndex).then(()=>ht())},getState(){return{...b,slitAlpha:Bn(b.slitAlpha),activeStage:Wi(b.stageProgress),renderer:p}},destroy(){ue=!0,me&&window.cancelAnimationFrame(me),window.removeEventListener("scroll",gi),window.removeEventListener("keydown",Ne),n.removeEventListener("pointerdown",hn),n.removeEventListener("pointermove",pi),n.removeEventListener("pointerup",un),n.removeEventListener("pointercancel",un),n.removeEventListener("dblclick",mi),vi.disconnect(),Vi.disconnect(),te.destroy(),f.destroy(),zt===T&&(zt=null)}};return zt=T,window.__ASPHERIC_CONTROLLER__=T,T}function M0(i,e){zt?.setStage(i,e)}function S0(i){zt?.setStageProgress(i)}function b0(i){zt?.setScenario(i)}function E0(i){zt?.setInputPreset(i)}function T0(i){zt?.setSlitAlpha(i)}function w0(i){zt?.setWeightGamma(i)}function A0(i){zt?.setIncoherentCompare(i)}function C0(i){zt?.setAutoTour(i)}function R0(i){zt?.renderDeterministic(i)}function I0(){return zt?zt.getState():{...ic(),activeStage:0,renderer:"webgl"}}function P0(){zt?.destroy()}if(typeof document<"u"){let i=()=>{if(window.__ASPHERIC_MANUAL_MOUNT__)return;let e=document.getElementById("light-surface-root");e&&pu(e)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}return _u(L0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
