"use strict";var AsphericLightSurface=(()=>{var $o=Object.defineProperty;var Wu=Object.getOwnPropertyDescriptor;var Xu=Object.getOwnPropertyNames;var qu=Object.prototype.hasOwnProperty;var $u=(i,e)=>{for(var t in e)$o(i,t,{get:e[t],enumerable:!0})},Yu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Xu(e))!qu.call(i,s)&&s!==t&&$o(i,s,{get:()=>e[s],enumerable:!(n=Wu(e,s))||n.enumerable});return i};var Zu=i=>Yu($o({},"__esModule",{value:!0}),i);var hv={};$u(hv,{CHAPTERS:()=>si,STAGES:()=>Tc,createStandaloneEngine:()=>j0,destroy:()=>cv,getState:()=>lv,mountLightSurface:()=>Vu,renderDeterministic:()=>ov,setAutoTour:()=>av,setIncoherentCompare:()=>rv,setInputPreset:()=>nv,setScenario:()=>tv,setSlitAlpha:()=>iv,setStage:()=>Q0,setStageProgress:()=>ev,setWeightGamma:()=>sv});var Ku=[0,1,2,3,4,5,6,7],Ju=[3,4,2,5,1,6,0,7],si=[{index:0,code:"01",tag:"[01 / SINGLE-SLIT FAN]",shortLabel:"Single Slit",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 SINGLE-SLIT FAN",title:"Phase-Encoded Inputs & Single-Slit Diffraction",lead:"Optical phase (0 rad = +1, \u03C0 rad = \u22121) compresses 64 image pixels into 8 signed laser slits \u2014 starting with Slit 4 alone on blank LiNbO\u2083 (\u03B3 = 0).",body:"Rather than needing one physical waveguide per pixel, a passive binary phase plate K \u2208 {\u22121, +1}\u2078\u02E3\u2078 flips the optical phase of selected pixels by \u03C0 before summing each row into slits S1\u2013S8 (S_{r+1} = \u03A3_c px_{r,c}\xB7K_{r,c}). Encoding signed data in phase multiplies input capacity per slit. With only Slit 4 active and zero programmed weights, 1550 nm light spreads into a wide Huygens fan across the eight sensors.",formulaLabel:"PHASE ENCODING & SINGLE-SLIT FAN",formulaValue:"S_{r+1} = \u03A3_c px_{r,c}\xB7K_{r,c} (0 / \u03C0),   E = x\u0302\u2084\xB7G\u2084\u2070(x,z),   \u03B3 = 0",accentColor:"#38bdf8",camera:{eye:[-7.2,5.3,8.15],target:[0,.14,-.35],fov:38}},{index:1,code:"02",tag:"[02 / MULTI-SLIT INTERFERENCE]",shortLabel:"Young Fringes",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 YOUNG FRINGES",title:"Multi-Slit Interference & Talbot Carpet",lead:"Slits S5, S3, and S6 ignite sequentially \u2014 carving unmistakable Young interference fringes and dark nodal valleys.",body:"Even on blank LiNbO\u2083 (\u03B3 = 0), overlapping coherent beams immediately interfere inside the crystal. Mid-slab between z \u2248 0.59 L and 0.71 L, constructive ridges and deep zero-intensity nodal valleys self-assemble into a Talbot carpet \u2014 the raw wave-optics substrate of linear superposition.",formulaLabel:"MULTI-SLIT SUPERPOSITION",formulaValue:"E(x, z) = \u03A3\u2098 \u03B1\u2098 x\u0302\u2098 G\u2098\u2070(x, z),   Talbot z \u2248 0.59\u20130.71 L",accentColor:"#60a5fa",camera:{eye:[-6.45,5.6,7.8],target:[0,.18,.12],fov:37}},{index:2,code:"03",tag:"[03 / WEIGHT COMPILATION]",shortLabel:"Pockels Cutaway",topologyCode:"V03",topologyBadge:"V03 \xB7 EXPLODED POCKELS CUTAWAY",title:"AI Model Weights Compiled as \u0394n(x, z) Mask",lead:"All eight phase-encoded slits engage as pre-calculated AI model weights project onto the crystal (\u03B3: 0 \u2192 1), bending flat light into a sharp prediction.",body:"A projected control pattern drives the electro-optic Pockels effect (r\u2083\u2083 = 30.8 pm/V), writing positive (+\u0394n, emerald) and negative (\u2212\u0394n, coral) refractive-index regions directly across the LiNbO\u2083 slab. Pre-calculated model weights \u2014 whether a handwriting recognizer, audio DCT filterbank, or linear token projection \u2014 compile straight into this optical mask, refracting coherent light onto the winning sensor and reprogramming milliseconds later.",formulaLabel:"POCKELS COUPLING",formulaValue:"\u0394n(x, z) = \u2212\xBD n\u2080\xB3 r\u2083\u2083 E_ctrl(x, z) \u21D0 W,   \u03B3: 0 \u2192 1",accentColor:"#34d399",camera:{eye:[-8.75,4.95,6.25],target:[0,.62,0],fov:39}},{index:3,code:"04",tag:"[04 / SIGNED ADDITION & SUBTRACTION]",shortLabel:"Phase + Veil",topologyCode:"V07",topologyBadge:"V07 \xB7 COMPLEX PHASE + GHOST VEIL",title:"Phase Arithmetic: Addition (+) & Subtraction (\u2212)",lead:"Phase-shifted waves relocate light \u0394I = I_coh \u2212 I_inc against the ghost incoherent veil \u2014 concentrating brightness on the prediction and darkening wrong sensors.",body:"Because light is a complex wave, phase carries sign: in-phase crests add constructively (+), while \u03C0-shifted waves cancel destructively (\u2212) so almost no light hits wrong output sensors. Inspect the live phasor walk: at the brightest sensor (the prediction), all eight slit arrows align tip-to-tail into a long vector; at the darkest sensors, opposing arrows curl back near zero to execute exact signed subtraction in flight.",formulaLabel:"INTERFERENCE EXCESS",formulaValue:"\u0394I = I_coh \u2212 I_inc = |\u03A3\u2098 E\u2098|\xB2 \u2212 \u03A3\u2098 |E\u2098|\xB2",accentColor:"#a78bfa",camera:{eye:[-6.65,4.25,7.75],target:[0,.28,.15],fov:38}},{index:4,code:"05",tag:"[05 / CONVERGENCE METROLOGY]",shortLabel:"Poynting Flow",topologyCode:"V10",topologyBadge:"V10 \xB7 ISO-CONTOURS + POYNTING FLOW",title:"Iso-Contours & Poynting Flux Convergence",lead:"Precision 3D elevation contours and Poynting streamlines track divergence (\u03BA < 0) into detector convergence (\u03BA > 0).",body:"Sub-pixel topographic contours map constant-intensity wavefronts across the 4 mm slab while exact Poynting flux streamlines follow energy transport \u03C8(x, z). Light diverges outward from all eight input slits (\u03BA < 0) before the compiled refractive-index landscape funnels power into a sharp convergence basin (\u03BA > 0) onto the winning photodiode.",formulaLabel:"POYNTING CONVERGENCE",formulaValue:"v = J\u2093 / I,   \u03BA = \u2212\u2202\u2093v   (\u03BA < 0 fan \u2192 \u03BA > 0 focus)",accentColor:"#bae6fd",camera:{eye:[-4.25,8.35,7.6],target:[0,.15,0],fov:37}},{index:5,code:"06",tag:"[06 / SUPERPOSITION & PREDICTION]",shortLabel:"Logit Pillars",topologyCode:"V04",topologyBadge:"V04 \xB7 RIDGELINES + 3D LOGIT PILLARS",title:"1 \u2192 8 Superlinear Buildup & 3D Logit Readout",lead:"Step slits 1 through 8 left-to-right and watch the winning 3D crystal pillar climb superlinearly over ghost wire pillars.",body:'Because coherent amplitudes sum before squaring, activating slits sequentially boosts the winning detector quadratically (~2% \u2192 12% \u2192 27% \u2192 48% \u2192 100%) \u2014 achieving 33\xD7\u201364\xD7 coherent gain over the ghost incoherent wire pillars while wrong classes remain dark. Scrub 1 \u2192 8, solo individual slits, or hold "No Interference" to inspect the optical multiply live.',formulaLabel:"COHERENT SUPERLINEAR GAIN",formulaValue:"P_coh(k) = |\u03A3\u2098\u208C\u2081\u1D4F A\u2098|\xB2 \u221D k\xB2   (33\xD7\u201364\xD7 vs P_inc)",accentColor:"#38bdf8",camera:{eye:[-6.75,5.15,9.6],target:[.05,.34,.45],fov:39}}],Tc=si,Mn=5;function Le(i,e,t){return i<e?e:i>t?t:i}function Ht(i,e,t){if(e===i)return t<i?0:1;let n=Le((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Ji(i,e="lr"){let t=Le(i,0,8),n=e==="center"?Ju:Ku,s=[0,0,0,0,0,0,0,0];for(let r=0;r<8;r++){let a=n[r];s[a]=Ht(r,r+1,t)}return s}function ri(i){let e=Le(i,0,Mn),t=[0,0,0,1,0,0,0,0],n=0;if(e<=1)t[3]=1,t[4]=Ht(.14,.4,e),t[2]=Ht(.4,.66,e),t[5]=Ht(.66,.94,e),n=0;else if(e<=2){let s=e-1;t[3]=1,t[4]=1,t[2]=1,t[5]=1;let r=Ht(.04,.34,s),a=Ht(.2,.5,s);t[1]=r,t[6]=r,t[0]=a,t[7]=a,n=Ht(.32,.96,s)}else t[0]=1,t[1]=1,t[2]=1,t[3]=1,t[4]=1,t[5]=1,t[6]=1,t[7]=1,n=1;return{slitAlpha:t,weightGamma:n}}function wi(i){return Le(Math.round(i),0,Mn)}var ju=new Uint8Array(new Uint16Array([255]).buffer)[0]===255,Yo=null;function Qu(){let i=new Float32Array(65536);for(let e=0;e<65536;e++){let t=e>>>15&1,n=e>>>10&31,s=e&1023,r;n===0?s===0?r=t?-0:0:r=(t?-1:1)*s*5960464477539063e-23:n===31?r=s===0?t?-1/0:1/0:Number.NaN:r=(t?-1:1)*Math.pow(2,n-15)*(1+s*.0009765625),i[e]=r}return i}function ed(){return Yo||(Yo=Qu()),Yo}var wc=new Float32Array(1),td=new Uint32Array(wc.buffer);function Ac(i){wc[0]=i;let e=td[0],t=e>>>16&32768,n=e&2147483647;if(n>=2139095040)return n>2139095040?t|32256|n>>>13&1023:t|31744;if(n>1199566847)return t|31744;if(n<947912704){if(n<855638016)return t;let l=n>>>23,c=n&8388607|8388608,h=126-l,d=1<<h-1,f=c>>>h&1,p=c+d-1+f>>>h;return t|p}let s=(n>>>23)-112,r=n&8388607,a=r>>>13&1,o=r+4095+a;return o>=8388608?t|s+1<<10:t|s<<10|o>>>13}function nd(i){if(typeof atob=="function"){let n=atob(i),s=n.length,r=new Uint8Array(s);for(let a=0;a<s;a++)r[a]=n.charCodeAt(a);return r.buffer}let e=Buffer.from(i,"base64"),t=new Uint8Array(e.byteLength);return t.set(e),t.buffer}function id(i){if(typeof i=="string")return nd(i);if(i instanceof Uint8Array){let e=new Uint8Array(i.byteLength);return e.set(i),e.buffer}return i}function Cc(i,e){if(ju){let s=new Uint16Array(i,0,e),r=new Uint16Array(e);return r.set(s),r}let t=new DataView(i),n=new Uint16Array(e);for(let s=0;s<e;s++)n[s]=t.getUint16(s*2,!0);return n}function Rc(i,e,t,n="scenario.green.f16"){let s=e*t,r=4*s*4,a=r*2;if(i.byteLength<a)throw new Error(`Green's basis binary ${n} truncated: got ${i.byteLength} bytes, expected ${a}`);let o=Cc(i,r),l=ed(),c=new Array(8),h=new Array(8);for(let d=0;d<8;d++)c[d]=new Float32Array(s),h[d]=new Float32Array(s);for(let d=0;d<4;d++){let f=d<<1,p=f+1,g=c[f],v=h[f],m=c[p],u=h[p],b=d*s*4;for(let _=0;_<s;_++){let x=b+(_<<2);g[_]=l[o[x]],v[_]=l[o[x+1]],m[_]=l[o[x+2]],u[_]=l[o[x+3]]}}return{greenRe:c,greenIm:h,greenHalfRaw:o}}function Ic(i,e,t,n){let s=t*n,r=s*2;if(i.byteLength<r)throw new Error(`Delta-n binary ${e.deltaNFile} truncated: got ${i.byteLength} bytes, expected ${r}`);let a=Cc(i,s),o=new Float32Array(s),l=1/65535,c=e.refs.dnMin,h=e.refs.dnMax-c,d=1/Math.max(e.refs.dnAbsMax,Math.abs(c),Math.abs(e.refs.dnMax),1e-12);for(let f=0;f<s;f++){let g=(c+a[f]*l*h)*d;o[f]=g<-1?-1:g>1?1:g}return o}function Lr(i){let{nx:e,nz:t,kDiff:n,modeSigma:s,channelX:r}=i,a=r.length,o=e*t,l=2/e,c=1/Math.max(1,t-1),h=s*s,d=1/h,f=new Float64Array(e);for(let m=0;m<e;m++)f[m]=-1+(m+.5)*l;let p=new Array(a),g=new Array(a),v=new Float64Array(a);for(let m=0;m<a;m++){p[m]=new Float32Array(o),g[m]=new Float32Array(o);let u=r[m],b=0;for(let _=0;_<e;_++){let x=f[_]-u;b+=Math.exp(-x*x*d)}v[m]=1/Math.sqrt(Math.max(l*b,1e-18))}for(let m=0;m<t;m++){let u=m*c,b=h,_=2*n*u,x=b*b+_*_,I=Math.sqrt(x),R=Math.sqrt(h/I),A=.5*Math.atan2(_,b),P=R*Math.cos(A),S=-R*Math.sin(A),y=.5/x,C=b*y,B=_*y,E=Math.sqrt(24/C),D=1/l,G=m*e;for(let U=0;U<a;U++){let $=r[U],F=v[U],O=F*P,le=F*S,pe=p[U],fe=g[U],Ce=Math.max(0,Math.floor(($-E+1)*D)),Y=Math.min(e-1,Math.ceil(($+E+1)*D));for(let ae=Ce;ae<=Y;ae++){let oe=f[ae]-$,he=oe*oe,Ee=he*C;if(Ee>24)continue;let Be=Math.exp(-Ee),xe=he*B,ke=Math.cos(xe),Pe=Math.sin(xe);pe[G+ae]=Be*(O*ke-le*Pe),fe[G+ae]=Be*(O*Pe+le*ke)}}}return{nx:e,nz:t,greenRe:p,greenIm:g}}function Pr(){return typeof window<"u"&&window.__ASPHERIC_BAKED_DATA__?window.__ASPHERIC_BAKED_DATA__:null}function Ir(i,e){let t=i.binaries?.[e];return t?id(t):null}var Zo=new Map,Ai=!1;function Pc(i){if(typeof document>"u")return Promise.reject(new Error(`Cannot load script fallback ${i} without DOM`));let e=Zo.get(i);if(e)return e;let t=new Promise((n,s)=>{let r=document.createElement("script");r.src=i,r.async=!0,r.onload=()=>n(),r.onerror=()=>{Zo.delete(i),s(new Error(`Failed to load JS fallback payload: ${i}`))},document.head.appendChild(r)});return Zo.set(i,t),t}async function sd(i){let e=Pr();if(e&&e.manifest&&e.manifest.version===2)return{manifest:e.manifest,source:"embedded"};if(!Ai)try{let n=await fetch(`${i}/manifest.json`,{cache:"default"});if(n.ok){let s=await n.json();if(s.version!==2)throw new Error(`Expected Light Surface manifest version 2, got ${String(s.version)}`);return{manifest:s,source:"network"}}Ai=!0}catch{Ai=!0}await Pc(`${i}/manifest.js`);let t=Pr();if(t&&t.manifest&&t.manifest.version===2)return{manifest:t.manifest,source:"embedded"};throw new Error(`Failed to load Light Surface v2 manifest from ${i}`)}async function Lc(i,e,t){let n=Pr(),s=n?Ir(n,t.greenFile):null,r=n?Ir(n,t.deltaNFile):null;if((!s||!r)&&!Ai)try{let[a,o]=await Promise.all([s?Promise.resolve(null):fetch(`${i}/${t.greenFile}`,{cache:"default"}),r?Promise.resolve(null):fetch(`${i}/${t.deltaNFile}`,{cache:"default"})]);a&&a.ok?s=await a.arrayBuffer():a&&!a.ok&&(Ai=!0),o&&o.ok?r=await o.arrayBuffer():o&&!o.ok&&(Ai=!0)}catch{Ai=!0}if(!s||!r){await Pc(`${i}/scenario-${e}.js`);let a=Pr();a&&(s||(s=Ir(a,t.greenFile)),r||(r=Ir(a,t.deltaNFile)))}if(!s||!r)throw new Error(`Failed to resolve binary payloads for scenario ${t.id}`);return{greenBuf:s,dnBuf:r}}var Ko=class{constructor(e="assets/light-surface/baked"){this.manifest=null;this.manifestPromise=null;this.blankBasis=null;this.source=null;this.scenarioCache=new Map;this.inFlight=new Map;this.baseUrl=e.replace(/\/+$/,"")}getSource(){return this.source}getManifest(){return this.manifest}async loadManifest(){if(this.manifest)return this.manifest;if(this.manifestPromise)return this.manifestPromise;this.manifestPromise=(async()=>{let{manifest:e,source:t}=await sd(this.baseUrl);return this.manifest=e,this.source=t,e})();try{return await this.manifestPromise}catch(e){throw this.manifestPromise=null,e}}getBlankBasis(e){if(this.blankBasis)return this.blankBasis;let t=e??this.manifest?.physics;if(!t)throw new Error("Cannot compute blank-slab basis before manifest is loaded");return this.blankBasis=Lr(t),this.blankBasis}getCachedScenario(e){let t=this.manifest;if(!t||t.scenarios.length===0)return;let n=t.scenarios.length,s=(e%n+n)%n;return this.scenarioCache.get(s)}async loadScenario(e){let t=await this.loadManifest(),n=t.scenarios.length;if(n===0)throw new Error("Light Surface manifest contains no scenarios");let s=(e%n+n)%n,r=this.scenarioCache.get(s);if(r)return r;let a=this.inFlight.get(s);if(a)return a;let o=t.scenarios[s],{nx:l,nz:c}=t.physics,h=(async()=>{let{greenBuf:d,dnBuf:f}=await Lc(this.baseUrl,s,o),{greenRe:p,greenIm:g,greenHalfRaw:v}=Rc(d,l,c,o.greenFile),m=Ic(f,o,l,c),u={meta:o,nx:l,nz:c,greenRe:p,greenIm:g,greenHalfRaw:v,deltaNNorm:m};return this.scenarioCache.set(s,u),u})();this.inFlight.set(s,h);try{return await h}finally{this.inFlight.delete(s)}}async preloadAll(){let e=await this.loadManifest();return Promise.all(e.scenarios.map((t,n)=>this.loadScenario(n)))}};async function Jo(i="assets/light-surface/baked"){return new Ko(i).loadManifest()}async function jo(i,e,t="assets/light-surface/baked"){let n=t.replace(/\/+$/,""),s=i.scenarios.length,r=(e%s+s)%s,a=i.scenarios[r],{nx:o,nz:l}=i.physics,{greenBuf:c,dnBuf:h}=await Lc(n,r,a),{greenRe:d,greenIm:f,greenHalfRaw:p}=Rc(c,o,l,a.greenFile),g=Ic(h,a,o,l);return{meta:a,nx:o,nz:l,greenRe:d,greenIm:f,greenHalfRaw:p,deltaNNorm:g}}function Ur(i,e){let t=i*e,n=new Array(8),s=new Array(8);for(let r=0;r<8;r++)n[r]=new Float64Array(8),s[r]=new Float64Array(8);return{nx:i,nz:e,t0Rgba:new Float32Array(t*4),t1Rgba:new Float32Array(t*4),coherentPowers:new Float64Array(8),incoherentPowers:new Float64Array(8),digitalRefPowers:new Float64Array(8),softmaxProbs:new Float64Array(8),phasorsRe:n,phasorsIm:s,iRow:new Float64Array(i),jxRow:new Float64Array(i),vRow:new Float64Array(i)}}function Ci(i,e,t){return i<e?e:i>t?t:i}function Qo(i,e,t,n,s,r,a,o){let l=i.nx,c=i.nz,h=l*c,d=o&&o.nx===l&&o.nz===c?o:Ur(l,c),f=Ci(a,0,1),p=f>=.5,g=p?i.greenRe:e.greenRe,v=p?i.greenIm:e.greenIm,m=i.deltaNNorm,{t0Rgba:u,t1Rgba:b,coherentPowers:_,incoherentPowers:x,digitalRefPowers:I,softmaxProbs:R,phasorsRe:A,phasorsIm:P,iRow:S,jxRow:y,vRow:C}=d,B=new Float64Array(8),E=[],D=[],G=[],U=0;for(let W=0;W<8;W++){let ce=Ci(r[W]??0,0,1),de=s[W]??0,be=ce*de;B[W]=be,ce>.05&&U++,Math.abs(be)>1e-8&&W<g.length&&W<v.length&&(E.push(be),D.push(g[W]),G.push(v[W]))}let $=E.length;if($===0)u.fill(0);else if($===1){let W=E[0],ce=D[0],de=G[0];for(let be=0;be<h;be++){let qe=W*ce[be],$e=W*de[be],Se=qe*qe+$e*$e,ze=be<<2;u[ze]=qe,u[ze+1]=$e,u[ze+2]=Se,u[ze+3]=Math.sqrt(Se)}}else if($===8){let W=E[0],ce=D[0],de=G[0],be=E[1],qe=D[1],$e=G[1],Se=E[2],ze=D[2],et=G[2],pt=E[3],yt=D[3],_t=G[3],Et=E[4],qt=D[4],Mi=G[4],Rn=E[5],Si=D[5],Vn=G[5],In=E[6],bi=D[6],Zi=G[6],Wn=E[7],Ki=D[7],Ei=G[7];for(let gt=0;gt<h;gt++){let ii=W*ce[gt],T=W*de[gt],X=ii*ii+T*T,K=be*qe[gt],J=be*$e[gt],H=K*K+J*J,ge=Se*ze[gt],we=Se*et[gt],Fe=ge*ge+we*we,N=pt*yt[gt],q=pt*_t[gt],Q=N*N+q*q,ue=Et*qt[gt],me=Et*Mi[gt],Me=ue*ue+me*me,Ve=Rn*Si[gt],Ze=Rn*Vn[gt],Ye=Ve*Ve+Ze*Ze,He=In*bi[gt],Mt=In*Zi[gt],rt=He*He+Mt*Mt,Ft=Wn*Ki[gt],Pn=Wn*Ei[gt],Ot=Ft*Ft+Pn*Pn,Ln=gt<<2;u[Ln]=ii+K+ge+N+ue+Ve+He+Ft,u[Ln+1]=T+J+we+q+me+Ze+Mt+Pn,u[Ln+2]=X+H+Fe+Q+Me+Ye+rt+Ot,u[Ln+3]=Math.sqrt(X)+Math.sqrt(H)+Math.sqrt(Fe)+Math.sqrt(Q)+Math.sqrt(Me)+Math.sqrt(Ye)+Math.sqrt(rt)+Math.sqrt(Ot)}}else{let W=E[0],ce=D[0],de=G[0];for(let be=0;be<h;be++){let qe=W*ce[be],$e=W*de[be],Se=qe*qe+$e*$e,ze=be<<2;u[ze]=qe,u[ze+1]=$e,u[ze+2]=Se,u[ze+3]=Math.sqrt(Se)}for(let be=1;be<$;be++){let qe=E[be],$e=D[be],Se=G[be];for(let ze=0;ze<h;ze++){let et=qe*$e[ze],pt=qe*Se[ze],yt=et*et+pt*pt,_t=ze<<2;u[_t]+=et,u[_t+1]+=pt,u[_t+2]+=yt,u[_t+3]+=Math.sqrt(yt)}}}let F=2/l,O=1/Math.max(1,c-1),pe=t.kDiff/F,fe=2*pe,Ce=.5*F,Y=.5/F,ae=1/F,he=1/(t.deltaPsi>1e-12?t.deltaPsi:t.modeSigma*Math.sqrt(Math.PI)/6),Be=.001*Math.max(n.refs.iRef,1e-9),xe=0,ke=0;for(let W=0;W<c;W++){let ce=W*l,de=ce<<2;for(let Se=0;Se<l;Se++){let ze=de+(Se<<2),et=u[ze],pt=u[ze+1];S[Se]=et*et+pt*pt}{let Se=u[de],ze=u[de+1],et=u[de+4],pt=u[de+5];y[0]=fe*(Se*(pt-ze)-ze*(et-Se))}for(let Se=1;Se<l-1;Se++){let ze=de+(Se<<2),et=u[ze],pt=u[ze+1],yt=u[ze+4]-u[ze-4],_t=u[ze+5]-u[ze-3];y[Se]=pe*(et*_t-pt*yt)}{let Se=de+(l-1<<2),ze=u[Se],et=u[Se+1],pt=u[Se-4],yt=u[Se-3];y[l-1]=fe*(ze*(et-yt)-et*(ze-pt))}let be=l>1?y[1]:y[0];W===0?xe=0:xe-=.5*O*(be+ke),ke=be;for(let Se=0;Se<l;Se++)C[Se]=y[Se]/(S[Se]+Be);let qe=l>1?Ce*(S[0]+S[1]):0,$e=xe-qe;for(let Se=0;Se<l;Se++){Se>0&&($e+=Ce*(S[Se-1]+S[Se]));let ze;Se===0?ze=-(C[1]-C[0])*ae:Se===l-1?ze=-(C[l-1]-C[l-2])*ae:ze=-(C[Se+1]-C[Se-1])*Y;let et=de+(Se<<2);b[et]=$e*he,b[et+1]=C[Se],b[et+2]=ze,b[et+3]=f*m[ce+Se]}}let Pe=(c-1)*l*4,Xe=0,L=0;for(let W=0;W<l;W++){let ce=Pe+(W<<2),de=u[ce],be=u[ce+1],qe=de*de+be*be,$e=u[ce+2];Xe+=Math.abs(qe-$e),L+=$e}let je=L>1e-12?Xe/L:0,ie=p?n.opticalMatrixRe:n.blankMatrixRe,Z=p?n.opticalMatrixIm:n.blankMatrixIm,ne=n.weightMatrix;for(let W=0;W<8;W++){let ce=ie[W],de=Z[W],be=ne[W],qe=A[W],$e=P[W],Se=0,ze=0,et=0,pt=0;for(let yt=0;yt<8;yt++){let _t=B[yt],Et=_t*(ce[yt]??0),qt=_t*(de[yt]??0);qe[yt]=Et,$e[yt]=qt,Se+=Et,ze+=qt,et+=Et*Et+qt*qt,pt+=_t*(be[yt]??0)}_[W]=Se*Se+ze*ze,x[W]=et,I[W]=pt*pt}let ye=0;for(let W=1;W<8;W++)_[W]>_[ye]&&(ye=W);let se=ye===0?1:0,w=-1/0,M=!1;for(let W=0;W<8;W++){if(W===ye)continue;let ce=x[W],de=_[W];if(ce<=1e-12)continue;let be=de/ce;if(be<.85){M=!0;let $e=Math.max(0,ce-de)/(be+.08);$e>w&&(w=$e,se=W)}}if(!M){let W=1/0;for(let ce=0;ce<8;ce++)ce!==ye&&_[ce]<W&&(W=_[ce],se=ce)}let V=_[ye]/Math.max(x[ye],1e-9),te=Math.max(n.refs.pRef,1e-9),re=4,j=-1/0;for(let W=0;W<8;W++){let ce=_[W]/te*re;ce>j&&(j=ce)}let Ue=0;for(let W=0;W<8;W++){let ce=Math.exp(_[W]/te*re-j);R[W]=ce,Ue+=ce}let _e=Ue>1e-18?1/Ue:1/8;for(let W=0;W<8;W++)R[W]*=_e;let De=0,Je=0,ve=0;for(let W=0;W<8;W++){let ce=_[W],de=I[W];De+=ce*de,Je+=ce*ce,ve+=de*de}let Ne=Math.sqrt(Je*ve),Ge=Ne>1e-18?Ci(De/Ne,0,1):0,Oe=t.channelX[ye]??0,Re=1.5*t.modeSigma,Qe=Ci(Oe-Re,-1,1),We=Ci(Oe+Re,-1,1),ot=W=>{let ce=Ci((W+1)/F-.5,0,l-1),de=Math.floor(ce),be=Math.min(l-1,de+1),qe=ce-de,$e=b[Pe+(de<<2)],Se=b[Pe+(be<<2)];return $e+(Se-$e)*qe},z=ot(Qe),Ae=ot(We),ee=z<=Ae?[z,Ae]:[Ae,z];return{nx:l,nz:c,t0Rgba:u,t1Rgba:b,coherentPowers:_,incoherentPowers:x,digitalRefPowers:I,softmaxProbs:R,phasorsRe:A,phasorsIm:P,activeSlitCount:U,winnerIndex:ye,cancelledIndex:se,winnerCoherentGain:V,relocatedFractionM:je,cosineVsDigital:Ge,winnerCatchmentPsi:ee}}function Dr(i,e=24){let{nx:t,nz:n,t0Rgba:s,t1Rgba:r,winnerCatchmentPsi:a}=i,o=Math.max(1,Math.round(e)),l=r[0],h=r[t-1<<2]-l;if(h<=1e-6||t<2||n<2)return[];let d=1/t,f=1/(n-1),p=a[0],g=a[1],v=new Float64Array(o),m=new Array(o);for(let u=0;u<o;u++){let b=l+(u+.5)/o*h;v[u]=b,m[u]={psiNorm:b,inWinnerCatchment:b>=p&&b<=g,u:new Float32Array(n),v:new Float32Array(n),intensity:new Float32Array(n),kappa:new Float32Array(n)}}for(let u=0;u<n;u++){let b=u*f,_=u*t*4,x=0;for(let I=0;I<o;I++){let R=v[I],A=m[I];A.v[u]=b;let P=r[_],S=r[_+(t-1<<2)];if(R<=P){A.u[u]=.5*d,A.intensity[u]=0,A.kappa[u]=r[_+2];continue}if(R>=S){A.u[u]=(t-.5)*d,A.intensity[u]=0,A.kappa[u]=r[_+(t-1<<2)+2];continue}for(;x<t-2&&r[_+(x+1<<2)]<R;)x++;let y=_+(x<<2),C=y+4,B=r[y],D=r[C]-B,G=D>1e-12?Ci((R-B)/D,0,1):0;A.u[u]=(x+G+.5)*d;let U=s[y]*s[y]+s[y+1]*s[y+1],$=s[C]*s[C]+s[C+1]*s[C+1];A.intensity[u]=U+($-U)*G;let F=r[y+2],O=r[C+2];A.kappa[u]=F+(O-F)*G}}return m}var lh=0,Bl=1,ch=2;var Ol=1,hh=2,Hn=3,cn=0,Jt=1,Ut=2,ti=0,Di=1,xn=2,Hl=3,kl=4,uh=5,di=100,dh=101,fh=102,ph=103,mh=104,gh=200,vh=201,xh=202,yh=203,da=204,fa=205,_h=206,Mh=207,Sh=208,bh=209,Eh=210,Th=211,wh=212,Ah=213,Ch=214,qa=0,$a=1,Ya=2,Fi=3,Za=4,Ka=5,Ja=6,ja=7,zl=0,Rh=1,Ih=2,An=0,Ph=1,Lh=2,Uh=3,Dh=4,Fh=5,Nh=6,Bh=7;var Gl=300,zi=301,Gi=302,Qa=303,eo=304,_r=306,pa=1e3,Tn=1001,ma=1002,Bt=1003,Oh=1004;var Mr=1005;var Lt=1006,to=1007;var gi=1008;var kn=1009,Vl=1010,Wl=1011,Rs=1012,no=1013,vi=1014,dn=1015,yn=1016,io=1017,so=1018,Is=1020,Xl=35902,ql=1021,$l=1022,nn=1023,Yl=1024,Zl=1025,gs=1026,Ps=1027,Kl=1028,ro=1029,Jl=1030,ao=1031;var oo=1033,Sr=33776,br=33777,Er=33778,Tr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,vo=37809,xo=37810,yo=37811,_o=37812,Mo=37813,So=37814,bo=37815,Eo=37816,To=37817,wo=37818,Ao=37819,Co=37820,Ro=37821,wr=36492,Io=36494,Po=36495,jl=36283,Lo=36284,Uo=36285,Do=36286;var $s=2300,ga=2301,ha=2302,Al=2400,Cl=2401,Rl=2402;var Hh=3200,kh=3201;var zh=0,Gh=1,ni="",Gt="srgb",Ni="srgb-linear",Ys="linear",ht="srgb";var Ui=7680;var Il=519,Vh=512,Wh=513,Xh=514,Ql=515,qh=516,$h=517,Yh=518,Zh=519,va=35044,Vi=35048;var ec="300 es",Nn=2e3,Zs=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,xa=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function el(i,e,t){return(1-t)*i+t*e}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],b=s[1],_=s[4],x=s[7],I=s[2],R=s[5],A=s[8];return r[0]=a*v+o*b+l*I,r[3]=a*m+o*_+l*R,r[6]=a*u+o*x+l*A,r[1]=c*v+h*b+d*I,r[4]=c*m+h*_+d*R,r[7]=c*u+h*x+d*A,r[2]=f*v+p*b+g*I,r[5]=f*m+p*_+g*R,r[8]=f*u+p*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Ke;function tc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kh(){let i=Ks("canvas");return i.style.display="block",i}var Uc={};function Ar(i){i in Uc||(Uc[i]=!0,console.warn(i))}function Jh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function jh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Ys:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:Ys,toXYZ:Dc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Dc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var lt=ad();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=Ks("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},od=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,Zt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Lt,a=gi,o=nn,l=kn,c=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Kn(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pa:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pa:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Gl;Zt.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,I=(u+1)/2,R=(h+f)/4,A=(d+v)/4,P=(g+m)/4;return _>x&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=A/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends jn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-o,u=l*f+c*p+h*g+d*v,b=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let I=Math.sqrt(_),R=Math.atan2(I,u*b);m=Math.sin(m*R)/I,o=Math.sin(o*R)/I}let x=o*b;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,d=d*m+v*x,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new k,Nc=new Qn,fi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Nr.subVectors(this.max,Ns),Qi.subVectors(e.a,Ns),es.subVectors(e.b,Ns),ts.subVectors(e.c,Ns),ai.subVectors(es,Qi),oi.subVectors(ts,es),Ri.subVectors(Qi,ts);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ri.z,Ri.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ri.z,0,-Ri.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ri.y,Ri.x,0];return!sl(t,Qi,es,ts,Nr)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Qi,es,ts,Nr))?!1:(Br.crossVectors(ai,oi),t=[Br.x,Br.y,Br.z],sl(t,Qi,es,ts,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new k,new k,new k,new k,new k,new k,new k,new k],Sn=new k,Fr=new fi,Qi=new k,es=new k,ts=new k,ai=new k,oi=new k,Ri=new k,Ns=new k,Nr=new k,Br=new k,Ii=new k;function sl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cd=new fi,Bs=new k,rl=new k,Bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(rl)),this.expandByPoint(Bs.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new k,al=new k,Or=new k,li=new k,ol=new k,Hr=new k,ll=new k,xs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),li.copy(this.origin).sub(al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=li.dot(this.direction),l=-li.dot(Or),c=li.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(al).addScaledVector(Or,f),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){ol.subVectors(t,e),Hr.subVectors(n,e),ll.crossVectors(ol,Hr);let a=this.direction.dot(ll),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);let l=o*this.direction.dot(Hr.crossVectors(li,Hr));if(l<0)return null;let c=o*this.direction.dot(ol.cross(li));if(c<0||l+c>a)return null;let h=-o*li.dot(ll);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,ud)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ci.crossVectors(n,on),ci.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ci.crossVectors(n,on)),ci.normalize(),kr.crossVectors(on,ci),s[0]=ci.x,s[4]=kr.x,s[8]=on.x,s[1]=ci.y,s[5]=kr.y,s[9]=on.y,s[2]=ci.z,s[6]=kr.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],b=n[3],_=n[7],x=n[11],I=n[15],R=s[0],A=s[4],P=s[8],S=s[12],y=s[1],C=s[5],B=s[9],E=s[13],D=s[2],G=s[6],U=s[10],$=s[14],F=s[3],O=s[7],le=s[11],pe=s[15];return r[0]=a*R+o*y+l*D+c*F,r[4]=a*A+o*C+l*G+c*O,r[8]=a*P+o*B+l*U+c*le,r[12]=a*S+o*E+l*$+c*pe,r[1]=h*R+d*y+f*D+p*F,r[5]=h*A+d*C+f*G+p*O,r[9]=h*P+d*B+f*U+p*le,r[13]=h*S+d*E+f*$+p*pe,r[2]=g*R+v*y+m*D+u*F,r[6]=g*A+v*C+m*G+u*O,r[10]=g*P+v*B+m*U+u*le,r[14]=g*S+v*E+m*$+u*pe,r[3]=b*R+_*y+x*D+I*F,r[7]=b*A+_*C+x*G+I*O,r[11]=b*P+_*B+x*U+I*le,r[15]=b*S+_*E+x*$+I*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],b=d*m*c-v*f*c+v*l*p-o*m*p-d*l*u+o*f*u,_=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,x=h*v*c-g*d*c+g*o*p-a*v*p-h*o*u+a*d*u,I=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,R=t*b+n*_+s*x+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=b*A,e[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*A,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*u+n*l*u)*A,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*A,e[4]=_*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*A,e[8]=x*A,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*u-t*d*u)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*A,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*A,e[12]=I*A,e[13]=(h*v*s-g*d*s+g*n*f-t*v*f-h*n*m+t*d*m)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*A,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,m=a*d,u=o*d,b=l*c,_=l*h,x=l*d,I=n.x,R=n.y,A=n.z;return s[0]=(1-(v+u))*I,s[1]=(p+x)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(p-x)*R,s[5]=(1-(f+u))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+_)*A,s[9]=(m-b)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let c=1/r,h=1/a,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Nn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===Nn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===Nn)g=(a+r)*d,v=-2*d;else if(o===Zs)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new k,bn=new xt,hd=new k(0,0,0),ud=new k(1,1,1),ci=new k,kr=new k,on=new k,Bc=new xt,Oc=new Qn,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,Hc=new k,is=new Qn,$n=new xt,zr=new k,Os=new k,fd=new k,pd=new Qn,kc=new k(1,0,0),zc=new k(0,1,0),Gc=new k(0,0,1),Vc={type:"added"},md={type:"removed"},ss={type:"childadded",child:null},cl={type:"childremoved",child:null},en=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new On,n=new Qn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Os,zr,this.up):$n.lookAt(zr,Os,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),is.setFromRotationMatrix($n),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new k(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new k,Yn=new k,hl=new k,Zn=new k,rs=new k,as=new k,Wc=new k,ul=new k,dl=new k,fl=new k,pl=new bt,ml=new bt,gl=new bt,Fn=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),Yn.subVectors(n,t),hl.subVectors(e,t);let a=En.dot(En),o=En.dot(Yn),l=En.dot(hl),c=Yn.dot(Yn),h=Yn.dot(hl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Yn.subVectors(e,t),En.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),ul.subVectors(e,n);let l=rs.dot(ul),c=as.dot(ul);if(l<=0&&c<=0)return t.copy(n);dl.subVectors(e,s);let h=rs.dot(dl),d=as.dot(dl);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(rs,a);fl.subVectors(e,r);let p=rs.dot(fl),g=as.dot(fl);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(as,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Wc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Wc,o);let u=1/(m+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=rd(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vl(a,r,e+1/3),this.g=vl(a,r,e),this.b=vl(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return lt.fromWorkingColorSpace(zt.copy(this),e),Math.round(it(zt.r*255,0,255))*65536+Math.round(it(zt.g*255,0,255))*256+Math.round(it(zt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Gt){lt.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Gr);let n=el(hi.h,Gr.h,t),s=el(hi.s,Gr.s,t),r=el(hi.l,Gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new nt;nt.NAMES=eu;var gd=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Di,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new k,Vr=new Te,vd=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==va&&(e.usage=this.usage),e}};var js=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},xd=0,mn=new xt,xl=new en,os=new k,ln=new fi,Hs=new fi,Pt=new k,dt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tc(e)?Qs:js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(ln.min,Hs.min),ln.expandByPoint(Pt),Pt.addVectors(ln.max,Hs.max),ln.expandByPoint(Pt)):(ln.expandByPoint(Hs.min),ln.expandByPoint(Hs.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Pt.add(os)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new k,l[P]=new k;let c=new k,h=new k,d=new k,f=new Te,p=new Te,g=new Te,v=new k,m=new k;function u(P,S,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(v),o[S].add(v),o[y].add(v),l[P].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,S=b.length;P<S;++P){let y=b[P],C=y.start,B=y.count;for(let E=C,D=C+B;E<D;E+=3)u(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new k,x=new k,I=new k,R=new k;function A(P){I.fromBufferAttribute(s,P),R.copy(I);let S=o[P];_.copy(S),_.sub(I.multiplyScalar(I.dot(S))).normalize(),x.crossVectors(R,S);let C=x.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,S=b.length;P<S;++P){let y=b[P],C=y.start,B=y.count;for(let E=C,D=C+B;E<D;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new st(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new xt,Pi=new xs,Wr=new Bi,qc=new k,Xr=new k,qr=new k,$r=new k,yl=new k,Yr=new k,$c=new k,Zr=new k,at=class extends en{constructor(e=new dt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(yl.fromBufferAttribute(d,e),a?Yr.addScaledVector(yl,h):Yr.addScaledVector(yl.sub(t),h))}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Wr,qc)===null||Pi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,I=_;x<I;x+=3){let R=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);s=Kr(this,u,e,n,c,h,d,R,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=Kr(this,a,e,n,c,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,I=_;x<I;x+=3){let R=x,A=x+1,P=x+2;s=Kr(this,u,e,n,c,h,d,R,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=m,_=m+1,x=m+2;s=Kr(this,a,e,n,c,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function yd(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===cn,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function Kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xr),i.getVertexPosition(l,qr),i.getVertexPosition(c,$r);let h=yd(i,e,t,n,Xr,qr,$r,$c);if(h){let d=new k;Fn.getBarycoord($c,Xr,qr,$r,d),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,l,c,d,new Te)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,l,c,d,new Te)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Fn.getNormal(Xr,qr,$r,f.normal),h.face=f,h.barycoord=d}return h}var Kt=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function g(v,m,u,b,_,x,I,R,A,P,S){let y=x/A,C=I/P,B=x/2,E=I/2,D=R/2,G=A+1,U=P+1,$=0,F=0,O=new k;for(let le=0;le<U;le++){let pe=le*C-E;for(let fe=0;fe<G;fe++){let Ce=fe*y-B;O[v]=Ce*b,O[m]=pe*_,O[u]=D,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[u]=R>0?1:-1,h.push(O.x,O.y,O.z),d.push(fe/A),d.push(1-le/P),$+=1}}for(let le=0;le<P;le++)for(let pe=0;pe<A;pe++){let fe=f+pe+G*le,Ce=f+pe+G*(le+1),Y=f+(pe+1)+G*(le+1),ae=f+(pe+1)+G*le;l.push(fe,Ce,ae),l.push(Ce,Y,ae),F+=6}o.addGroup(p,F,S),p+=F,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function _d(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var tu={clone:Wi,merge:Wt},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=_d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},er=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new k,Yc=new Te,Zc=new Te,Vt=class extends er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Zc),t.subVectors(Zc,Yc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,Sa=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ls,cs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(ls,cs,e,t);a.layers=this.layers,this.add(a);let o=new Vt(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new Vt(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tr=class extends Zt{constructor(e=[],t=zi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Lt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ti});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=Lt),new Sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Nt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ir=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=va,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new k,sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ms=class extends ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hs,ks=new k,us=new k,ds=new k,fs=new Te,zs=new Te,nu=new xt,Jr=new k,Gs=new k,jr=new k,Kc=new Te,_l=new Te,Jc=new Te,rr=class extends en{constructor(e=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new sr(n,3,0,!1)),hs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=hs,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qr(Jr.set(-.5,-.5,0),ds,a,us,s,r),Qr(Gs.set(.5,-.5,0),ds,a,us,s,r),Qr(jr.set(.5,.5,0),ds,a,us,s,r),Kc.set(0,0),_l.set(1,0),Jc.set(1,1);let o=e.ray.intersectTriangle(Jr,Gs,jr,!1,ks);if(o===null&&(Qr(Gs.set(-.5,.5,0),ds,a,us,s,r),_l.set(0,1),o=e.ray.intersectTriangle(Jr,jr,Gs,!1,ks),o===null))return;let l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),uv:Fn.getInterpolation(ks,Jr,Gs,jr,Kc,_l,Jc,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(i,e,t,n,s,r){fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zs.x=r*fs.x-s*fs.y,zs.y=s*fs.x+r*fs.y):zs.copy(fs),i.copy(e),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(nu)}var ar=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bt,h=Bt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ml=new k,Ed=new k,Td=new Ke,Un=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Td.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Bi,ea=new k,or=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],b=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+a,f+h,m+g,x+b).normalize(),n[3].setComponents(l-a,f-h,m-g,x-b).normalize(),n[4].setComponents(l-o,f-d,m-v,x-_).normalize(),t===Nn)n[5].setComponents(l+o,f+d,m+v,x+_).normalize();else if(t===Zs)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gn=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ta=new k,wa=new k,jc=new xt,Vs=new xs,ta=new Bi,Sl=new k,Qc=new k,wn=class extends en{constructor(e=new dt,t=new gn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ta.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(wa);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;jc.copy(s).invert(),Vs.copy(e.ray).applyMatrix4(jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=h.getX(v),b=h.getX(v+1),_=na(this,e,Vs,l,u,b,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),u=na(this,e,Vs,l,v,m,g-1);u&&t.push(u)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=na(this,e,Vs,l,v,v+1,v);u&&t.push(u)}if(this.isLineLoop){let v=na(this,e,Vs,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function na(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),wa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ta,wa,Sl,Qc)>n)return;Sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sl);if(!(c<e.near||c>e.far))return{distance:c,point:Qc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var eh=new k,th=new k,vn=class extends wn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)eh.fromBufferAttribute(t,s),th.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eh.distanceTo(th);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ss=class extends wn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var bs=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class extends Zt{constructor(e,t,n=vi,s,r,a,o=Bt,l=Bt,c,h=gs){if(h!==gs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new xt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(it(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(it(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends Es{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ia=new k,bl=new ic,El=new ic,Tl=new ic,Ca=class extends hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),El.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),Tl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),El.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Tl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(bl.calc(l),El.calc(l),Tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function wd(i,e){let t=1-i;return t*t*e}function Ad(i,e){return 2*(1-i)*i*e}function Cd(i,e){return i*i*e}function Xs(i,e,t,n){return wd(i,e)+Ad(i,t)+Cd(i,n)}function Rd(i,e){let t=1-i;return t*t*t*e}function Id(i,e){let t=1-i;return 3*t*t*i*e}function Pd(i,e){return 3*(1-i)*i*i*e}function Ld(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Rd(i,e)+Id(i,t)+Pd(i,n)+Ld(i,s)}var cr=class extends hn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends hn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y),qs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hr=class extends hn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends hn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends hn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends hn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(nh(o,l.x,c.x,h.x,d.x),nh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ca,CubicBezierCurve:cr,CubicBezierCurve3:Ra,EllipseCurve:Es,LineCurve:hr,LineCurve3:Ia,QuadraticBezierCurve:ur,QuadraticBezierCurve3:Pa,SplineCurve:dr}),La=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}},fr=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hr(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ur(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new cr(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new dr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Es(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ts=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,v=[],m=n/2,u=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(p,2));function b(){let x=new k,I=new k,R=0,A=(t-e)/n;for(let P=0;P<=r;P++){let S=[],y=P/r,C=y*(t-e)+e;for(let B=0;B<=s;B++){let E=B/s,D=E*l+o,G=Math.sin(D),U=Math.cos(D);I.x=C*G,I.y=-y*n+m,I.z=C*U,d.push(I.x,I.y,I.z),x.set(G,A,U).normalize(),f.push(x.x,x.y,x.z),p.push(E,1-y),S.push(g++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let y=v[S][P],C=v[S+1][P],B=v[S+1][P+1],E=v[S][P+1];(e>0||S!==0)&&(h.push(y,C,E),R+=3),(t>0||S!==r-1)&&(h.push(C,B,E),R+=3)}c.addGroup(u,R,0),u+=R}function _(x){let I=g,R=new Te,A=new k,P=0,S=x===!0?e:t,y=x===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let D=B/s*l+o,G=Math.cos(D),U=Math.sin(D);A.x=S*U,A.y=m*y,A.z=S*G,d.push(A.x,A.y,A.z),f.push(0,y,0),R.x=G*.5+.5,R.y=U*.5*y+.5,p.push(R.x,R.y),g++}for(let B=0;B<s;B++){let E=I+B,D=C+B;x===!0?h.push(D,D+1,E):h.push(D+1,D,E),P+=3}c.addGroup(u,P,x===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=new k,ra=new k,wl=new k,aa=new Fn,Oi=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ua*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:m,c:u}=aa;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),u.fromBufferAttribute(o,c[2]),aa.getNormal(wl),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let _=(b+1)%3,x=d[b],I=d[_],R=aa[h[b]],A=aa[h[_]],P=`${x}_${I}`,S=`${I}_${x}`;S in f&&f[S]?(wl.dot(f[S].normal)<=r&&(p.push(R.x,R.y,R.z),p.push(A.x,A.y,A.z)),f[S]=null):P in f||(f[P]={index0:c[b],index1:c[_],normal:wl.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];sa.fromBufferAttribute(o,v),ra.fromBufferAttribute(o,m),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new Tt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ws=class extends fr{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fr().fromJSON(s))}return this}};function Ud(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=iu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Od(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return pr(r,a,t,o,l,c,0),a}function iu(i,e,t,n,s){let r;if(s===Zd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ih(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ih(a/n|0,i[a],i[a+1],r);return r&&As(r,r.next)&&(gr(r),r=r.next),r}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||St(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Vd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Fd(i,n,s,r):Dd(i)){e.push(l.i,i.i,c.i),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Nd(Hi(i),e),pr(i,e,t,n,s,r,2)):a===2&&Bd(i,e,t,n,s,r):pr(Hi(i),e,t,n,s,r,1);break}}}function Dd(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Ws(s,o,r,l,a,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),u=Ll(p,g,e,t,n),b=Ll(v,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=u&&x&&x.z<=b;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ws(o,h,l,d,c,f,_.x,_.y)&&St(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ws(o,h,l,d,c,f,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=u;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ws(o,h,l,d,c,f,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ws(o,h,l,d,c,f,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Nd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&ru(n,t,t.next,s)&&mr(n,s)&&mr(s,n)&&(e.push(n.i,t.i,s.i),gr(t),gr(t.next),t=i=s),t=t.next}while(t!==i);return Hi(t)}function Bd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qd(a,o)){let l=au(a,o);a=Hi(a,a.next),l=Hi(l,l.next),pr(a,e,t,n,s,r,0),pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Od(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=iu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xd(c))}s.sort(Hd);for(let r=0;r<s.length;r++)t=kd(s[r],t);return t}function Hd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function kd(i,e){let t=zd(i,e);if(!t)return e;let n=au(t,i);return Hi(n,n.next),Hi(t,t.next)}function zd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&su(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);mr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Gd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Gd(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Vd(i,e,t,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function su(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&su(i,e,t,n,s,r,a,o)}function qd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$d(i,e)&&(mr(i,e)&&mr(e,i)&&Yd(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||As(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function ru(i,e,t,n){let s=la(St(i,e,t)),r=la(St(i,e,n)),a=la(St(t,n,i)),o=la(St(t,n,e));return!!(s!==r&&a!==o||s===0&&oa(i,t,e)||r===0&&oa(i,n,e)||a===0&&oa(t,i,n)||o===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function $d(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Yd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function au(i,e){let t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ih(i,e,t,n){let s=Ul(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(e,t,n=2){return Ud(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sh(e),rh(n,e);let a=e.length;t.forEach(sh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,rh(n,t[l]);let o=Dl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vr=class i extends dt{constructor(e=new ws([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Kd,_,x=!1,I,R,A,P;u&&(_=u.getSpacedPoints(h),x=!0,f=!1,I=u.computeFrenetFrames(h,!1),R=new k,A=new k,P=new k),f||(m=0,p=0,g=0,v=0);let S=o.extractPoints(c),y=S.shape,C=S.holes;if(!ms.isClockWise(y)){y=y.reverse();for(let ie=0,Z=C.length;ie<Z;ie++){let ne=C[ie];ms.isClockWise(ne)&&(C[ie]=ne.reverse())}}function E(ie){let ne=10000000000000001e-36,ye=ie[0];for(let se=1;se<=ie.length;se++){let w=se%ie.length,M=ie[w],V=M.x-ye.x,te=M.y-ye.y,re=V*V+te*te,j=Math.max(Math.abs(M.x),Math.abs(M.y),Math.abs(ye.x),Math.abs(ye.y)),Ue=ne*j*j;if(re<=Ue){ie.splice(w,1),se--;continue}ye=M}}E(y),C.forEach(E);let D=C.length,G=y;for(let ie=0;ie<D;ie++){let Z=C[ie];y=y.concat(Z)}function U(ie,Z,ne){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Z,ne)}let $=y.length;function F(ie,Z,ne){let ye,se,w,M=ie.x-Z.x,V=ie.y-Z.y,te=ne.x-ie.x,re=ne.y-ie.y,j=M*M+V*V,Ue=M*re-V*te;if(Math.abs(Ue)>Number.EPSILON){let _e=Math.sqrt(j),De=Math.sqrt(te*te+re*re),Je=Z.x-V/_e,ve=Z.y+M/_e,Ne=ne.x-re/De,Ge=ne.y+te/De,Oe=((Ne-Je)*re-(Ge-ve)*te)/(M*re-V*te);ye=Je+M*Oe-ie.x,se=ve+V*Oe-ie.y;let Re=ye*ye+se*se;if(Re<=2)return new Te(ye,se);w=Math.sqrt(Re/2)}else{let _e=!1;M>Number.EPSILON?te>Number.EPSILON&&(_e=!0):M<-Number.EPSILON?te<-Number.EPSILON&&(_e=!0):Math.sign(V)===Math.sign(re)&&(_e=!0),_e?(ye=-V,se=M,w=Math.sqrt(j)):(ye=M,se=V,w=Math.sqrt(j/2))}return new Te(ye/w,se/w)}let O=[];for(let ie=0,Z=G.length,ne=Z-1,ye=ie+1;ie<Z;ie++,ne++,ye++)ne===Z&&(ne=0),ye===Z&&(ye=0),O[ie]=F(G[ie],G[ne],G[ye]);let le=[],pe,fe=O.concat();for(let ie=0,Z=D;ie<Z;ie++){let ne=C[ie];pe=[];for(let ye=0,se=ne.length,w=se-1,M=ye+1;ye<se;ye++,w++,M++)w===se&&(w=0),M===se&&(M=0),pe[ye]=F(ne[ye],ne[w],ne[M]);le.push(pe),fe=fe.concat(pe)}let Ce=[],Y=[];for(let ie=0;ie<m;ie++){let Z=ie/m,ne=p*Math.cos(Z*Math.PI/2),ye=g*Math.sin(Z*Math.PI/2)+v;for(let se=0,w=G.length;se<w;se++){let M=U(G[se],O[se],ye);ke(M.x,M.y,-ne),Z==0&&Ce.push(M)}for(let se=0,w=D;se<w;se++){let M=C[se];pe=le[se];let V=[];for(let te=0,re=M.length;te<re;te++){let j=U(M[te],pe[te],ye);ke(j.x,j.y,-ne),Z==0&&V.push(j)}Z==0&&Y.push(V)}}let ae=ms.triangulateShape(Ce,Y),oe=ae.length,he=g+v;for(let ie=0;ie<$;ie++){let Z=f?U(y[ie],fe[ie],he):y[ie];x?(A.copy(I.normals[0]).multiplyScalar(Z.x),R.copy(I.binormals[0]).multiplyScalar(Z.y),P.copy(_[0]).add(A).add(R),ke(P.x,P.y,P.z)):ke(Z.x,Z.y,0)}for(let ie=1;ie<=h;ie++)for(let Z=0;Z<$;Z++){let ne=f?U(y[Z],fe[Z],he):y[Z];x?(A.copy(I.normals[ie]).multiplyScalar(ne.x),R.copy(I.binormals[ie]).multiplyScalar(ne.y),P.copy(_[ie]).add(A).add(R),ke(P.x,P.y,P.z)):ke(ne.x,ne.y,d/h*ie)}for(let ie=m-1;ie>=0;ie--){let Z=ie/m,ne=p*Math.cos(Z*Math.PI/2),ye=g*Math.sin(Z*Math.PI/2)+v;for(let se=0,w=G.length;se<w;se++){let M=U(G[se],O[se],ye);ke(M.x,M.y,d+ne)}for(let se=0,w=C.length;se<w;se++){let M=C[se];pe=le[se];for(let V=0,te=M.length;V<te;V++){let re=U(M[V],pe[V],ye);x?ke(re.x,re.y+_[h-1].y,_[h-1].x+ne):ke(re.x,re.y,d+ne)}}}Ee(),Be();function Ee(){let ie=s.length/3;if(f){let Z=0,ne=$*Z;for(let ye=0;ye<oe;ye++){let se=ae[ye];Pe(se[2]+ne,se[1]+ne,se[0]+ne)}Z=h+m*2,ne=$*Z;for(let ye=0;ye<oe;ye++){let se=ae[ye];Pe(se[0]+ne,se[1]+ne,se[2]+ne)}}else{for(let Z=0;Z<oe;Z++){let ne=ae[Z];Pe(ne[2],ne[1],ne[0])}for(let Z=0;Z<oe;Z++){let ne=ae[Z];Pe(ne[0]+$*h,ne[1]+$*h,ne[2]+$*h)}}n.addGroup(ie,s.length/3-ie,0)}function Be(){let ie=s.length/3,Z=0;xe(G,Z),Z+=G.length;for(let ne=0,ye=C.length;ne<ye;ne++){let se=C[ne];xe(se,Z),Z+=se.length}n.addGroup(ie,s.length/3-ie,1)}function xe(ie,Z){let ne=ie.length;for(;--ne>=0;){let ye=ne,se=ne-1;se<0&&(se=ie.length-1);for(let w=0,M=h+m*2;w<M;w++){let V=$*w,te=$*(w+1),re=Z+ye+V,j=Z+se+V,Ue=Z+se+te,_e=Z+ye+te;Xe(re,j,Ue,_e)}}}function ke(ie,Z,ne){l.push(ie),l.push(Z),l.push(ne)}function Pe(ie,Z,ne){L(ie),L(Z),L(ne);let ye=s.length/3,se=b.generateTopUV(n,s,ye-3,ye-2,ye-1);je(se[0]),je(se[1]),je(se[2])}function Xe(ie,Z,ne,ye){L(ie),L(Z),L(ye),L(Z),L(ne),L(ye);let se=s.length/3,w=b.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);je(w[0]),je(w[1]),je(w[3]),je(w[1]),je(w[2]),je(w[3])}function L(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function je(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,e.options)}},Kd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-d),new Te(f,1-g),new Te(v,1-u)]:[new Te(o,1-l),new Te(h,1-d),new Te(p,1-g),new Te(m,1-u)]}};function Jd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let b=u*f-a;for(let _=0;_<c;_++){let x=_*d-r;g.push(x,-b,0),v.push(0,0,1),m.push(_/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let _=b+c*u,x=b+c*(u+1),I=b+1+c*(u+1),R=b+1+c*u;p.push(_,x,R),p.push(x,I,R)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cs=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,f=new k,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let b=[],_=u/n,x=0;u===0&&a===0?x=.5/t:u===n&&l===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){let R=I/t;d.x=-e*Math.cos(s+R*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(s+R*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(R+x,1-_),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let _=h[u][b+1],x=h[u][b],I=h[u+1][b],R=h[u+1][b+1];(u!==0||a>0)&&p.push(_,x,R),(u!==n-1||l<Math.PI)&&p.push(x,I,R)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=e,o=2*t-n;break;case Rl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cl:a=e,l=2*n-t;break;case Rl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,u=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let I=0;I!==o;++I)r[I]=u*a[h+I]+b*a[c+I]+_*a[l+I]+x*a[d+I];return r}},Na=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Ba=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&jd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ga;var pi=class extends un{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=$s;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="color";var Ha=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var ka=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends un{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=$s;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},ou=new Ga,Va=class{constructor(e){this.manager=e!==void 0?e:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var sc="\\[\\]\\.:\\/",Qd=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",ef="[^"+sc.replace("\\.","")+"]",tf=/((?:WC+[\/:])*)/.source.replace("WC",rc),nf=/(WCOD+)?/.source.replace("WCOD",ef),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),af=new RegExp("^"+tf+nf+sf+rf+"$"),of=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qd,"")}static parseTrackName(e){let t=af.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Fl;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var ah=new xt,yr=class{constructor(e,t,n=0,s=1/0){this.ray=new xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(oh),n}};function oh(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],e,t,!0)}}function ac(i,e,t,n){let s=lf(n);switch(t){case ql:return i*e;case Yl:return i*e;case Zl:return i*e*2;case Kl:return i*e/s.components*s.byteLength;case ro:return i*e/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case ao:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case nn:return i*e*4/s.components*s.byteLength;case oo:return i*e*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:case uo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case ho:return Math.max(i,8)*Math.max(e,8)/2;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wr:case Io:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lf(i){switch(i){case kn:case Vl:return{byteLength:1,components:1};case Rs:case Wl:case yn:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case vi:case no:case dn:return{byteLength:4,components:1};case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function Pu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Df=`#define PI 3.141592653589793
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nf=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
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
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,Bm=`#define TOON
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
}`,Hm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Gm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:xf,batching_pars_vertex:yf,batching_vertex:_f,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:If,color_pars_fragment:Pf,color_pars_vertex:Lf,color_vertex:Uf,common:Df,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Nf,displacementmap_pars_vertex:Bf,displacementmap_vertex:Of,emissivemap_fragment:Hf,emissivemap_pars_fragment:kf,colorspace_fragment:zf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:$f,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:Jf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:xp,map_particle_fragment:yp,map_particle_pars_fragment:_p,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Ip,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Bp,opaque_fragment:Op,packing:Hp,premultiplied_alpha_fragment:kp,project_vertex:zp,dithering_fragment:Gp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:$p,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:ym,equirect_vert:_m,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:wm,meshlambert_frag:Am,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Im,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Um,meshphysical_vert:Dm,meshphysical_frag:Fm,meshtoon_vert:Nm,meshtoon_frag:Bm,points_vert:Om,points_frag:Hm,shadow_vert:km,shadow_frag:zm,sprite_vert:Gm,sprite_frag:Vm},Ie={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},zn={basic:{uniforms:Wt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Wt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Wt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Wt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Wt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Wt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Wt([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Wt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Wt([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Wt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Wt([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Wt([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Wt([Ie.lights,Ie.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};zn.physical={uniforms:Wt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Fo={r:0,b:0,g:0},Xi=new On,Wm=new xt;function Xm(i,e,t,n,s,r,a){let o=new nt(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,I=g(_);I===null?u(o,l):I&&I.isColor&&(u(I,1),x=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let I=g(x);I&&(I.isCubeTexture||I.mapping===_r)?(h===void 0&&(h=new at(new Kt(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:Wi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(x.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Xi)),h.material.toneMapped=lt.getTransfer(I.colorSpace)!==ht,(d!==I||f!==I.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=I,f=I.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new at(new tn(2,2),new ft({name:"BackgroundMaterial",uniforms:Wi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(I.colorSpace)!==ht,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,f=I.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,x){_.getRGB(Fo,nc(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(o,l)},render:v,addToRenderList:m,dispose:b}}function qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,C,B,E,D){let G=!1,U=d(E,B,C);r!==U&&(r=U,c(r.object)),G=p(y,E,B,D),G&&g(y,E,B,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(y,C,B,E),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,C,B){let E=B.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let G=D[C.id];G===void 0&&(G={},D[C.id]=G);let U=G[E];return U===void 0&&(U=f(l()),G[E]=U),U}function f(y){let C=[],B=[],E=[];for(let D=0;D<t;D++)C[D]=0,B[D]=0,E[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:E,object:y,attributes:{},index:null}}function p(y,C,B,E){let D=r.attributes,G=C.attributes,U=0,$=B.getAttributes();for(let F in $)if($[F].location>=0){let le=D[F],pe=G[F];if(pe===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),le===void 0||le.attribute!==pe||pe&&le.data!==pe.data)return!0;U++}return r.attributesNum!==U||r.index!==E}function g(y,C,B,E){let D={},G=C.attributes,U=0,$=B.getAttributes();for(let F in $)if($[F].location>=0){let le=G[F];le===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));let pe={};pe.attribute=le,le&&le.data&&(pe.data=le.data),D[F]=pe,U++}r.attributes=D,r.attributesNum=U,r.index=E}function v(){let y=r.newAttributes;for(let C=0,B=y.length;C<B;C++)y[C]=0}function m(y){u(y,0)}function u(y,C){let B=r.newAttributes,E=r.enabledAttributes,D=r.attributeDivisors;B[y]=1,E[y]===0&&(i.enableVertexAttribArray(y),E[y]=1),D[y]!==C&&(i.vertexAttribDivisor(y,C),D[y]=C)}function b(){let y=r.newAttributes,C=r.enabledAttributes;for(let B=0,E=C.length;B<E;B++)C[B]!==y[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function _(y,C,B,E,D,G,U){U===!0?i.vertexAttribIPointer(y,C,B,D,G):i.vertexAttribPointer(y,C,B,E,D,G)}function x(y,C,B,E){v();let D=E.attributes,G=B.getAttributes(),U=C.defaultAttributeValues;for(let $ in G){let F=G[$];if(F.location>=0){let O=D[$];if(O===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),O!==void 0){let le=O.normalized,pe=O.itemSize,fe=e.get(O);if(fe===void 0)continue;let Ce=fe.buffer,Y=fe.type,ae=fe.bytesPerElement,oe=Y===i.INT||Y===i.UNSIGNED_INT||O.gpuType===no;if(O.isInterleavedBufferAttribute){let he=O.data,Ee=he.stride,Be=O.offset;if(he.isInstancedInterleavedBuffer){for(let xe=0;xe<F.locationSize;xe++)u(F.location+xe,he.meshPerAttribute);y.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let xe=0;xe<F.locationSize;xe++)m(F.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let xe=0;xe<F.locationSize;xe++)_(F.location+xe,pe/F.locationSize,Y,le,Ee*ae,(Be+pe/F.locationSize*xe)*ae,oe)}else{if(O.isInstancedBufferAttribute){for(let he=0;he<F.locationSize;he++)u(F.location+he,O.meshPerAttribute);y.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let he=0;he<F.locationSize;he++)m(F.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let he=0;he<F.locationSize;he++)_(F.location+he,pe/F.locationSize,Y,le,pe*ae,pe/F.locationSize*he*ae,oe)}}else if(U!==void 0){let le=U[$];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(F.location,le);break;case 3:i.vertexAttrib3fv(F.location,le);break;case 4:i.vertexAttrib4fv(F.location,le);break;default:i.vertexAttrib1fv(F.location,le)}}}}b()}function I(){P();for(let y in n){let C=n[y];for(let B in C){let E=C[B];for(let D in E)h(E[D].object),delete E[D];delete C[B]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let B in C){let E=C[B];for(let D in E)h(E[D].object),delete E[D];delete C[B]}delete n[y.id]}function A(y){for(let C in n){let B=n[C];if(B[y.id]===void 0)continue;let E=B[y.id];for(let D in E)h(E[D].object),delete E[D];delete B[y.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function $m(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==dn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:I,maxSamples:R}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Un,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,_=b*4,x=u.clippingState||null;l.value=x,x=h(g,f,_,p);for(let I=0;I!==_;++I)x[I]=t[I];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=p+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Km(i){let e=new WeakMap;function t(a,o){return o===Qa?a.mapping=zi:o===eo&&(a.mapping=Gi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Qa||o===eo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ba(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Us=4,lu=[.125,.215,.35,.446,.526,.582],Yi=20,oc=new Wa,cu=new nt,lc=null,cc=0,hc=0,uc=!1,$i=(1+Math.sqrt(5))/2,Ls=1/$i,hu=[new k(-$i,Ls,0),new k($i,Ls,0),new k(-Ls,0,$i),new k(Ls,0,$i),new k(0,$i,-Ls),new k(0,$i,Ls),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Jm=new k,Oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jm}=r;lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,hc),this._renderer.xr.enabled=uc,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:yn,format:nn,colorSpace:Ni,depthBuffer:!1},s=uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=Qm(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,s,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(cu),d.toneMapping=An,d.autoClear=!1;let g=new Ct({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),v=new at(new Kt,g),m=!1,u=e.background;u?u.isColor&&(g.color.copy(u),e.background=null,m=!0):(g.color.copy(cu),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let x=this._cubeSize;No(s,_*x,b>2?x:0,x,x),d.setRenderTarget(s),m&&d.render(v,l),d.render(e,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zi||e.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;No(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hu[(s-r-1)%hu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let u=[],b=0;for(let A=0;A<Yi;++A){let P=A/v,S=Math.exp(-P*P/2);u.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<u.length;A++)u[A]=u[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[s],I=3*x*(s>_-Us?s-_+Us:0),R=4*(this._cubeSize-x);No(t,I,R,3*x,2*x),l.setRenderTarget(t),l.render(d,oc)}};function jm(i){let e=[],t=[],n=[],s=i,r=i-Us+1+lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Us?l=lu[a-i+Us-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,b=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let R=0;R<p;R++){let A=R%3*2/3-1,P=R>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];b.set(S,v*g*R),_.set(f,m*g*R);let y=[R,R,R,R,R,R];x.set(y,u*g*R)}let I=new dt;I.setAttribute("position",new st(b,v)),I.setAttribute("uv",new st(_,m)),I.setAttribute("faceIndex",new st(x,u)),e.push(I),s>Us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uu(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qm(i,e,t){let n=new Float32Array(Yi),s=new k(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function du(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function fu(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function eg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Qa||l===eo,h=l===zi||l===Gi;if(c||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Oo(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Oo(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ng(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let _=0,x=b.length;_<x;_+=3){let I=b[_+0],R=b[_+1],A=b[_+2];f.push(I,R,R,A,A,I)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let I=_+0,R=_+1,A=_+2;f.push(I,R,R,A,A,I)}}else return;let m=new(tc(f)?Qs:js)(f,1);m.version=v;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ig(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let b=0;b<g;b++)u+=p[b]*v[b];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*I*4*d),A=new Js(R,x,I,d);A.type=dn,A.needsUpdate=!0;let P=_*4;for(let y=0;y<d;y++){let C=m[y],B=u[y],E=b[y],D=x*I*4*y;for(let G=0;G<C.count;G++){let U=G*P;p===!0&&(s.fromBufferAttribute(C,G),R[D+U+0]=s.x,R[D+U+1]=s.y,R[D+U+2]=s.z,R[D+U+3]=0),g===!0&&(s.fromBufferAttribute(B,G),R[D+U+4]=s.x,R[D+U+5]=s.y,R[D+U+6]=s.z,R[D+U+7]=0),v===!0&&(s.fromBufferAttribute(E,G),R[D+U+8]=s.x,R[D+U+9]=s.y,R[D+U+10]=s.z,R[D+U+11]=E.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Te(x,I)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ag(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Lu=new Zt,pu=new lr(1,1),Uu=new Js,Du=new Ma,Fu=new tr,mu=[],gu=[],vu=new Float32Array(16),xu=new Float32Array(9),yu=new Float32Array(4);function Fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),It(t,n)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),It(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),It(t,n)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pu.compareFunction=Ql,r=pu):r=Lu,t.setTexture2D(e||r,s)}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Du,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fu,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uu,s)}function wg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return yg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){let t=Fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Rg(i,e){let t=Fs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ig(i,e){let t=Fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){let t=Fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lg(i,e){let t=Fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ug(i,e){let t=Fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Ng(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function Og(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function kg(i,e){i.uniform3uiv(this.addr,e)}function zg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Lu,r[a])}function Vg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Du,r[a])}function Wg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fu,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uu,r[a])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Ug;case 5124:case 35670:return Dg;case 35667:case 35671:return Fg;case 35668:case 35672:return Ng;case 35669:case 35673:return Bg;case 5125:return Og;case 36294:return Hg;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function _u(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_u(t,c===void 0?new fc(o,i,e):new pc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new mc(o),_u(t,d)),t=d}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$g(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yg=37297,Zg=0;function Kg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Su=new Ke;function Jg(i){lt._getMatrix(Su,lt.workingColorSpace,i);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Ys:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Kg(i.getShaderSource(e),a)}else return s}function jg(i,e){let t=Jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qg(i,e){let t;switch(e){case Ph:t="Linear";break;case Lh:t="Reinhard";break;case Uh:t="Cineon";break;case Dh:t="ACESFilmic";break;case Nh:t="AgX";break;case Bh:t="Neutral";break;case Fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new k;function e0(){lt.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function n0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cr(i){return i!==""}function Eu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(s0,a0)}var r0=new Map;function a0(i,e){let t=tt[e];if(t===void 0){let n=r0.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gc(t)}var o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(o0,l0)}function l0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function c0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function h0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Gi:e="ENVMAP_TYPE_CUBE";break;case _r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function d0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zl:e="ENVMAP_BLENDING_MULTIPLY";break;case Rh:e="ENVMAP_BLENDING_MIX";break;case Ih:e="ENVMAP_BLENDING_ADD";break}return e}function f0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function p0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c0(t),c=h0(t),h=u0(t),d=d0(t),f=f0(t),p=t0(t),g=n0(r),v=s.createProgram(),m,u,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),u.length>0&&(u+=`
`)):(m=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),u=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?tt.tonemapping_pars_fragment:"",t.toneMapping!==An?Qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),e0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=gc(a),a=Eu(a,t),a=Tu(a,t),o=gc(o),o=Eu(o,t),o=Tu(o,t),a=wu(a),o=wu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=b+m+a,x=b+u+o,I=Mu(s,s.VERTEX_SHADER,_),R=Mu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,I),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v).trim(),E=s.getShaderInfoLog(I).trim(),D=s.getShaderInfoLog(R).trim(),G=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,R);else{let $=bu(s,I,"vertex"),F=bu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+$+`
`+F)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(E===""||D==="")&&(U=!1);U&&(C.diagnostics={runnable:G,programLog:B,vertexShader:{log:E,prefix:m},fragmentShader:{log:D,prefix:u}})}s.deleteShader(I),s.deleteShader(R),P=new Ds(s,v),S=i0(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Yg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}var m0=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xc(e),t.set(e,n)),n}},xc=class{constructor(e){this.id=m0++,this.code=e,this.usedTimes=0}};function g0(i,e,t,n,s,r,a){let o=new ys,l=new vc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,B,E){let D=B.fog,G=E.geometry,U=S.isMeshStandardMaterial?B.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),F=$&&$.mapping===_r?$.image.height:null,O=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pe=le!==void 0?le.length:0,fe=0;G.morphAttributes.position!==void 0&&(fe=1),G.morphAttributes.normal!==void 0&&(fe=2),G.morphAttributes.color!==void 0&&(fe=3);let Ce,Y,ae,oe;if(O){let Se=zn[O];Ce=Se.vertexShader,Y=Se.fragmentShader}else Ce=S.vertexShader,Y=S.fragmentShader,l.update(S),ae=l.getVertexShaderID(S),oe=l.getFragmentShaderID(S);let he=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Be=E.isInstancedMesh===!0,xe=E.isBatchedMesh===!0,ke=!!S.map,Pe=!!S.matcap,Xe=!!$,L=!!S.aoMap,je=!!S.lightMap,ie=!!S.bumpMap,Z=!!S.normalMap,ne=!!S.displacementMap,ye=!!S.emissiveMap,se=!!S.metalnessMap,w=!!S.roughnessMap,M=S.anisotropy>0,V=S.clearcoat>0,te=S.dispersion>0,re=S.iridescence>0,j=S.sheen>0,Ue=S.transmission>0,_e=M&&!!S.anisotropyMap,De=V&&!!S.clearcoatMap,Je=V&&!!S.clearcoatNormalMap,ve=V&&!!S.clearcoatRoughnessMap,Ne=re&&!!S.iridescenceMap,Ge=re&&!!S.iridescenceThicknessMap,Oe=j&&!!S.sheenColorMap,Re=j&&!!S.sheenRoughnessMap,Qe=!!S.specularMap,We=!!S.specularColorMap,ot=!!S.specularIntensityMap,z=Ue&&!!S.transmissionMap,Ae=Ue&&!!S.thicknessMap,ee=!!S.gradientMap,W=!!S.alphaMap,ce=S.alphaTest>0,de=!!S.alphaHash,be=!!S.extensions,qe=An;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(qe=i.toneMapping);let $e={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:Y,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:xe,batchingColor:xe&&E._colorsTexture!==null,instancing:Be,instancingColor:Be&&E.instanceColor!==null,instancingMorph:Be&&E.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ni,alphaToCoverage:!!S.alphaToCoverage,map:ke,matcap:Pe,envMap:Xe,envMapMode:Xe&&$.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:je,bumpMap:ie,normalMap:Z,displacementMap:f&&ne,emissiveMap:ye,normalMapObjectSpace:Z&&S.normalMapType===Gh,normalMapTangentSpace:Z&&S.normalMapType===zh,metalnessMap:se,roughnessMap:w,anisotropy:M,anisotropyMap:_e,clearcoat:V,clearcoatMap:De,clearcoatNormalMap:Je,clearcoatRoughnessMap:ve,dispersion:te,iridescence:re,iridescenceMap:Ne,iridescenceThicknessMap:Ge,sheen:j,sheenColorMap:Oe,sheenRoughnessMap:Re,specularMap:Qe,specularColorMap:We,specularIntensityMap:ot,transmission:Ue,transmissionMap:z,thicknessMap:Ae,gradientMap:ee,opaque:S.transparent===!1&&S.blending===Di&&S.alphaToCoverage===!1,alphaMap:W,alphaTest:ce,alphaHash:de,combine:S.combine,mapUv:ke&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:je&&v(S.lightMap.channel),bumpMapUv:ie&&v(S.bumpMap.channel),normalMapUv:Z&&v(S.normalMap.channel),displacementMapUv:ne&&v(S.displacementMap.channel),emissiveMapUv:ye&&v(S.emissiveMap.channel),metalnessMapUv:se&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:_e&&v(S.anisotropyMap.channel),clearcoatMapUv:De&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Je&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(S.sheenRoughnessMap.channel),specularMapUv:Qe&&v(S.specularMap.channel),specularColorMapUv:We&&v(S.specularColorMap.channel),specularIntensityMapUv:ot&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:Ae&&v(S.thicknessMap.channel),alphaMapUv:W&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Z||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!G.attributes.uv&&(ke||W),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ee,skinning:E.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:ke&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ut,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function u(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let y=g[S.type],C;if(y){let B=zn[y];C=tu.clone(B.uniforms)}else C=S.uniforms;return C}function I(S,y){let C;for(let B=0,E=h.length;B<E;B++){let D=h[B];if(D.cacheKey===y){C=D,++C.usedTimes;break}}return C===void 0&&(C=new p0(i,y,S,r),h.push(C)),C}function R(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:I,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:P}}function v0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,g,v,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),e++,u}function o(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||x0),n.length>1&&n.sort(f||Cu),s.length>1&&s.sort(f||Cu)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function y0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new nt};break;case"SpotLight":t={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function M0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var S0=0;function b0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E0(i){let e=new _0,t=M0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new xt,a=new xt;function o(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,b=0,_=0,x=0,I=0,R=0,A=0;c.sort(b0);for(let S=0,y=c.length;S<y;S++){let C=c[S],B=C.color,E=C.intensity,D=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*E,d+=B.g*E,f+=B.b*E;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],E);A++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,F=t.get(C);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=U,p++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(B).multiplyScalar(E),U.distance=D,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[v]=U;let $=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,$.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[v]=$.matrix,C.castShadow){let F=t.get(C);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=G,x++}v++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(B).multiplyScalar(E),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let $=C.shadow,F=t.get(C);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(E),U.groundColor.copy(C.groundColor).multiplyScalar(E),n.hemi[u]=U,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==b||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==I||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=b,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=I,P.numLightProbes=A,n.version=S0++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let _=c[u];if(_.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new E0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function T0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`;function C0(i,e,t){let n=new or,s=new Te,r=new Te,a=new bt,o=new Ua({depthPacking:kh}),l=new Da,c={},h=t.maxTextureSize,d={[cn]:Jt,[Jt]:cn,[Ut]:Ut},f=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:w0,fragmentShader:A0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let u=this.type;this.render=function(R,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ti),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let E=u!==Hn&&this.type===Hn,D=u===Hn&&this.type!==Hn;for(let G=0,U=R.length;G<U;G++){let $=R[G],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();if(s.multiply(O),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||E===!0||D===!0){let pe=this.type!==Hn?{minFilter:Bt,magFilter:Bt}:{};F.map!==null&&F.map.dispose(),F.map=new Bn(s.x,s.y,pe),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let le=F.getViewportCount();for(let pe=0;pe<le;pe++){let fe=F.getViewport(pe);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),B.viewport(a),F.updateMatrices($,pe),n=F.getFrustum(),x(A,P,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===Hn&&b(F,P),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function b(R,A){let P=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Bn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,P,p,v,null)}function _(R,A,P,S){let y=null,C=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=y.uuid,E=A.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let G=D[E];G===void 0&&(G=y.clone(),D[E]=G,A.addEventListener("dispose",I)),y=G}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Hn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=P}return y}function x(R,A,P,S,y){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let E=e.update(R),D=R.material;if(Array.isArray(D)){let G=E.groups;for(let U=0,$=G.length;U<$;U++){let F=G[U],O=D[F.materialIndex];if(O&&O.visible){let le=_(R,O,S,y);R.onBeforeShadow(i,R,A,P,E,le,F),i.renderBufferDirect(P,null,E,le,R,F),R.onAfterShadow(i,R,A,P,E,le,F)}}}else if(D.visible){let G=_(R,D,S,y);R.onBeforeShadow(i,R,A,P,E,G,null),i.renderBufferDirect(P,null,E,G,R,null),R.onAfterShadow(i,R,A,P,E,G,null)}}let B=R.children;for(let E=0,D=B.length;E<D;E++)x(B[E],A,P,S,y)}function I(R){R.target.removeEventListener("dispose",I);for(let P in c){let S=c[P],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var R0={[qa]:$a,[Ya]:Ja,[Za]:ja,[Fi]:Ka,[$a]:qa,[Ja]:Ya,[ja]:Za,[Ka]:Fi};function I0(i,e){function t(){let z=!1,Ae=new bt,ee=null,W=new bt(0,0,0,0);return{setMask:function(ce){ee!==ce&&!z&&(i.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){z=ce},setClear:function(ce,de,be,qe,$e){$e===!0&&(ce*=qe,de*=qe,be*=qe),Ae.set(ce,de,be,qe),W.equals(Ae)===!1&&(i.clearColor(ce,de,be,qe),W.copy(Ae))},reset:function(){z=!1,ee=null,W.set(-1,0,0,0)}}}function n(){let z=!1,Ae=!1,ee=null,W=null,ce=null;return{setReversed:function(de){if(Ae!==de){let be=e.get("EXT_clip_control");de?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Ae=de;let qe=ce;ce=null,this.setClear(qe)}},getReversed:function(){return Ae},setTest:function(de){de?he(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(de){ee!==de&&!z&&(i.depthMask(de),ee=de)},setFunc:function(de){if(Ae&&(de=R0[de]),W!==de){switch(de){case qa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=de}},setLocked:function(de){z=de},setClear:function(de){ce!==de&&(Ae&&(de=1-de),i.clearDepth(de),ce=de)},reset:function(){z=!1,ee=null,W=null,ce=null,Ae=!1}}}function s(){let z=!1,Ae=null,ee=null,W=null,ce=null,de=null,be=null,qe=null,$e=null;return{setTest:function(Se){z||(Se?he(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Se){Ae!==Se&&!z&&(i.stencilMask(Se),Ae=Se)},setFunc:function(Se,ze,et){(ee!==Se||W!==ze||ce!==et)&&(i.stencilFunc(Se,ze,et),ee=Se,W=ze,ce=et)},setOp:function(Se,ze,et){(de!==Se||be!==ze||qe!==et)&&(i.stencilOp(Se,ze,et),de=Se,be=ze,qe=et)},setLocked:function(Se){z=Se},setClear:function(Se){$e!==Se&&(i.clearStencil(Se),$e=Se)},reset:function(){z=!1,Ae=null,ee=null,W=null,ce=null,de=null,be=null,qe=null,$e=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,_=null,x=null,I=null,R=null,A=new nt(0,0,0),P=0,S=!1,y=null,C=null,B=null,E=null,D=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=$>=2);let O=null,le={},pe=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Ce=new bt().fromArray(pe),Y=new bt().fromArray(fe);function ae(z,Ae,ee,W){let ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(z,de),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<ee;be++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Ae+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return de}let oe={};oe[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Fi),ie(!1),Z(Bl),he(i.CULL_FACE),L(ti);function he(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ee(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Be(z,Ae){return d[z]!==Ae?(i.bindFramebuffer(z,Ae),d[z]=Ae,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ae),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function xe(z,Ae){let ee=p,W=!1;if(z){ee=f.get(Ae),ee===void 0&&(ee=[],f.set(Ae,ee));let ce=z.textures;if(ee.length!==ce.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let de=0,be=ce.length;de<be;de++)ee[de]=i.COLOR_ATTACHMENT0+de;ee.length=ce.length,W=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,W=!0);W&&i.drawBuffers(ee)}function ke(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Pe={[di]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[fh]:i.FUNC_REVERSE_SUBTRACT};Pe[ph]=i.MIN,Pe[mh]=i.MAX;let Xe={[gh]:i.ZERO,[vh]:i.ONE,[xh]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function L(z,Ae,ee,W,ce,de,be,qe,$e,Se){if(z===ti){v===!0&&(Ee(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),z!==uh){if(z!==m||Se!==S){if((u!==di||x!==di)&&(i.blendEquation(i.FUNC_ADD),u=di,x=di),Se)switch(z){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,_=null,I=null,R=null,A.set(0,0,0),P=0,m=z,S=Se}return}ce=ce||Ae,de=de||ee,be=be||W,(Ae!==u||ce!==x)&&(i.blendEquationSeparate(Pe[Ae],Pe[ce]),u=Ae,x=ce),(ee!==b||W!==_||de!==I||be!==R)&&(i.blendFuncSeparate(Xe[ee],Xe[W],Xe[de],Xe[be]),b=ee,_=W,I=de,R=be),(qe.equals(A)===!1||$e!==P)&&(i.blendColor(qe.r,qe.g,qe.b,$e),A.copy(qe),P=$e),m=z,S=!1}function je(z,Ae){z.side===Ut?Ee(i.CULL_FACE):he(i.CULL_FACE);let ee=z.side===Jt;Ae&&(ee=!ee),ie(ee),z.blending===Di&&z.transparent===!1?L(ti):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let W=z.stencilWrite;o.setTest(W),W&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function Z(z){z!==lh?(he(i.CULL_FACE),z!==C&&(z===Bl?i.cullFace(i.BACK):z===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),C=z}function ne(z){z!==B&&(U&&i.lineWidth(z),B=z)}function ye(z,Ae,ee){z?(he(i.POLYGON_OFFSET_FILL),(E!==Ae||D!==ee)&&(i.polygonOffset(Ae,ee),E=Ae,D=ee)):Ee(i.POLYGON_OFFSET_FILL)}function se(z){z?he(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function w(z){z===void 0&&(z=i.TEXTURE0+G-1),O!==z&&(i.activeTexture(z),O=z)}function M(z,Ae,ee){ee===void 0&&(O===null?ee=i.TEXTURE0+G-1:ee=O);let W=le[ee];W===void 0&&(W={type:void 0,texture:void 0},le[ee]=W),(W.type!==z||W.texture!==Ae)&&(O!==ee&&(i.activeTexture(ee),O=ee),i.bindTexture(z,Ae||oe[z]),W.type=z,W.texture=Ae)}function V(){let z=le[O];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Je(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(z){Ce.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ce.copy(z))}function Re(z){Y.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Y.copy(z))}function Qe(z,Ae){let ee=c.get(Ae);ee===void 0&&(ee=new WeakMap,c.set(Ae,ee));let W=ee.get(z);W===void 0&&(W=i.getUniformBlockIndex(Ae,z.name),ee.set(z,W))}function We(z,Ae){let W=c.get(Ae).get(z);l.get(Ae)!==W&&(i.uniformBlockBinding(Ae,W,z.__bindingPointIndex),l.set(Ae,W))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,le={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,_=null,x=null,I=null,R=null,A=new nt(0,0,0),P=0,S=!1,y=null,C=null,B=null,E=null,D=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ee,bindFramebuffer:Be,drawBuffers:xe,useProgram:ke,setBlending:L,setMaterial:je,setFlipSided:ie,setCullFace:Z,setLineWidth:ne,setPolygonOffset:ye,setScissorTest:se,activeTexture:w,bindTexture:M,unbindTexture:V,compressedTexImage2D:te,compressedTexImage3D:re,texImage2D:Ne,texImage3D:Ge,updateUBOMapping:Qe,uniformBlockBinding:We,texStorage2D:Je,texStorage3D:ve,texSubImage2D:j,texSubImage3D:Ue,compressedTexSubImage2D:_e,compressedTexSubImage3D:De,scissor:Oe,viewport:Re,reset:ot}}function P0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):Ks("canvas")}function v(w,M,V){let te=1,re=se(w);if((re.width>V||re.height>V)&&(te=V/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor(te*re.width),Ue=Math.floor(te*re.height);d===void 0&&(d=g(j,Ue));let _e=M?g(j,Ue):d;return _e.width=j,_e.height=Ue,_e.getContext("2d").drawImage(w,0,0,j,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+j+"x"+Ue+")."),_e}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,M,V,te,re=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=M;if(M===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),M===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){let Ue=re?Ys:lt.getTransfer(te);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Ue===ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(w,M){let V;return w?M===null||M===vi||M===Is?V=i.DEPTH24_STENCIL8:M===dn?V=i.DEPTH32F_STENCIL8:M===Rs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===Is?V=i.DEPTH_COMPONENT24:M===dn?V=i.DEPTH_COMPONENT32F:M===Rs&&(V=i.DEPTH_COMPONENT16),V}function I(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Bt&&w.minFilter!==Lt?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function R(w){let M=w.target;M.removeEventListener("dispose",R),P(M),M.isVideoTexture&&h.delete(M)}function A(w){let M=w.target;M.removeEventListener("dispose",A),y(M)}function P(w){let M=n.get(w);if(M.__webglInit===void 0)return;let V=w.source,te=f.get(V);if(te){let re=te[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(w),Object.keys(te).length===0&&f.delete(V)}n.remove(w)}function S(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let V=w.source,te=f.get(V);delete te[M.__cacheKey],a.memory.textures--}function y(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let re=0;re<M.__webglFramebuffer[te].length;re++)i.deleteFramebuffer(M.__webglFramebuffer[te][re]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=w.textures;for(let te=0,re=V.length;te<re;te++){let j=n.get(V[te]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(V[te])}n.remove(w)}let C=0;function B(){C=0}function E(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function D(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function G(w,M){let V=n.get(w);if(w.isVideoTexture&&ne(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){let te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,w,M);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function U(w,M){let V=n.get(w);if(w.version>0&&V.__version!==w.version){Y(V,w,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function $(w,M){let V=n.get(w);if(w.version>0&&V.__version!==w.version){Y(V,w,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function F(w,M){let V=n.get(w);if(w.version>0&&V.__version!==w.version){ae(V,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let O={[pa]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},le={[Bt]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},pe={[Vh]:i.NEVER,[Zh]:i.ALWAYS,[Wh]:i.LESS,[Ql]:i.LEQUAL,[Xh]:i.EQUAL,[Yh]:i.GEQUAL,[qh]:i.GREATER,[$h]:i.NOTEQUAL};function fe(w,M){if(M.type===dn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Lt||M.magFilter===to||M.magFilter===Mr||M.magFilter===gi||M.minFilter===Lt||M.minFilter===to||M.minFilter===Mr||M.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,O[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,O[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,O[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,le[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bt||M.minFilter!==Mr&&M.minFilter!==gi||M.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ce(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",R));let te=M.source,re=f.get(te);re===void 0&&(re={},f.set(te,re));let j=D(M);if(j!==w.__cacheKey){re[j]===void 0&&(re[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[j].usedTimes++;let Ue=re[w.__cacheKey];Ue!==void 0&&(re[w.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(M)),w.__cacheKey=j,w.__webglTexture=re[j].texture}return V}function Y(w,M,V){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);let re=Ce(w,M),j=M.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+V);let Ue=n.get(j);if(j.version!==Ue.__version||re===!0){t.activeTexture(i.TEXTURE0+V);let _e=lt.getPrimaries(lt.workingColorSpace),De=M.colorSpace===ni?null:lt.getPrimaries(M.colorSpace),Je=M.colorSpace===ni||_e===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ve=v(M.image,!1,s.maxTextureSize);ve=ye(M,ve);let Ne=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type),Oe=_(M.internalFormat,Ne,Ge,M.colorSpace,M.isVideoTexture);fe(te,M);let Re,Qe=M.mipmaps,We=M.isVideoTexture!==!0,ot=Ue.__version===void 0||re===!0,z=j.dataReady,Ae=I(M,ve);if(M.isDepthTexture)Oe=x(M.format===Ps,M.type),ot&&(We?t.texStorage2D(i.TEXTURE_2D,1,Oe,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ve.width,ve.height,0,Ne,Ge,null));else if(M.isDataTexture)if(Qe.length>0){We&&ot&&t.texStorage2D(i.TEXTURE_2D,Ae,Oe,Qe[0].width,Qe[0].height);for(let ee=0,W=Qe.length;ee<W;ee++)Re=Qe[ee],We?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Re.width,Re.height,Ne,Ge,Re.data):t.texImage2D(i.TEXTURE_2D,ee,Oe,Re.width,Re.height,0,Ne,Ge,Re.data);M.generateMipmaps=!1}else We?(ot&&t.texStorage2D(i.TEXTURE_2D,Ae,Oe,ve.width,ve.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,Ne,Ge,ve.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,ve.width,ve.height,0,Ne,Ge,ve.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){We&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Oe,Qe[0].width,Qe[0].height,ve.depth);for(let ee=0,W=Qe.length;ee<W;ee++)if(Re=Qe[ee],M.format!==nn)if(Ne!==null)if(We){if(z)if(M.layerUpdates.size>0){let ce=ac(Re.width,Re.height,M.format,M.type);for(let de of M.layerUpdates){let be=Re.data.subarray(de*ce/Re.data.BYTES_PER_ELEMENT,(de+1)*ce/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,de,Re.width,Re.height,1,Ne,be)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Re.width,Re.height,ve.depth,Ne,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Oe,Re.width,Re.height,ve.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Re.width,Re.height,ve.depth,Ne,Ge,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Oe,Re.width,Re.height,ve.depth,0,Ne,Ge,Re.data)}else{We&&ot&&t.texStorage2D(i.TEXTURE_2D,Ae,Oe,Qe[0].width,Qe[0].height);for(let ee=0,W=Qe.length;ee<W;ee++)Re=Qe[ee],M.format!==nn?Ne!==null?We?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Re.width,Re.height,Ne,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Oe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Re.width,Re.height,Ne,Ge,Re.data):t.texImage2D(i.TEXTURE_2D,ee,Oe,Re.width,Re.height,0,Ne,Ge,Re.data)}else if(M.isDataArrayTexture)if(We){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Oe,ve.width,ve.height,ve.depth),z)if(M.layerUpdates.size>0){let ee=ac(ve.width,ve.height,M.format,M.type);for(let W of M.layerUpdates){let ce=ve.data.subarray(W*ee/ve.data.BYTES_PER_ELEMENT,(W+1)*ee/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,ve.width,ve.height,1,Ne,Ge,ce)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Ge,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ve.width,ve.height,ve.depth,0,Ne,Ge,ve.data);else if(M.isData3DTexture)We?(ot&&t.texStorage3D(i.TEXTURE_3D,Ae,Oe,ve.width,ve.height,ve.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Ge,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ve.width,ve.height,ve.depth,0,Ne,Ge,ve.data);else if(M.isFramebufferTexture){if(ot)if(We)t.texStorage2D(i.TEXTURE_2D,Ae,Oe,ve.width,ve.height);else{let ee=ve.width,W=ve.height;for(let ce=0;ce<Ae;ce++)t.texImage2D(i.TEXTURE_2D,ce,Oe,ee,W,0,Ne,Ge,null),ee>>=1,W>>=1}}else if(Qe.length>0){if(We&&ot){let ee=se(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Oe,ee.width,ee.height)}for(let ee=0,W=Qe.length;ee<W;ee++)Re=Qe[ee],We?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ne,Ge,Re):t.texImage2D(i.TEXTURE_2D,ee,Oe,Ne,Ge,Re);M.generateMipmaps=!1}else if(We){if(ot){let ee=se(ve);t.texStorage2D(i.TEXTURE_2D,Ae,Oe,ee.width,ee.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ge,ve)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ne,Ge,ve);m(M)&&u(te),Ue.__version=j.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ae(w,M,V){if(M.image.length!==6)return;let te=Ce(w,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);let j=n.get(re);if(re.version!==j.__version||te===!0){t.activeTexture(i.TEXTURE0+V);let Ue=lt.getPrimaries(lt.workingColorSpace),_e=M.colorSpace===ni?null:lt.getPrimaries(M.colorSpace),De=M.colorSpace===ni||Ue===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Je=M.isCompressedTexture||M.image[0].isCompressedTexture,ve=M.image[0]&&M.image[0].isDataTexture,Ne=[];for(let W=0;W<6;W++)!Je&&!ve?Ne[W]=v(M.image[W],!0,s.maxCubemapSize):Ne[W]=ve?M.image[W].image:M.image[W],Ne[W]=ye(M,Ne[W]);let Ge=Ne[0],Oe=r.convert(M.format,M.colorSpace),Re=r.convert(M.type),Qe=_(M.internalFormat,Oe,Re,M.colorSpace),We=M.isVideoTexture!==!0,ot=j.__version===void 0||te===!0,z=re.dataReady,Ae=I(M,Ge);fe(i.TEXTURE_CUBE_MAP,M);let ee;if(Je){We&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Qe,Ge.width,Ge.height);for(let W=0;W<6;W++){ee=Ne[W].mipmaps;for(let ce=0;ce<ee.length;ce++){let de=ee[ce];M.format!==nn?Oe!==null?We?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce,0,0,de.width,de.height,Oe,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce,Qe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce,0,0,de.width,de.height,Oe,Re,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce,Qe,de.width,de.height,0,Oe,Re,de.data)}}}else{if(ee=M.mipmaps,We&&ot){ee.length>0&&Ae++;let W=se(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Qe,W.width,W.height)}for(let W=0;W<6;W++)if(ve){We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Ne[W].width,Ne[W].height,Oe,Re,Ne[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Qe,Ne[W].width,Ne[W].height,0,Oe,Re,Ne[W].data);for(let ce=0;ce<ee.length;ce++){let be=ee[ce].image[W].image;We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce+1,0,0,be.width,be.height,Oe,Re,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce+1,Qe,be.width,be.height,0,Oe,Re,be.data)}}else{We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Oe,Re,Ne[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Qe,Oe,Re,Ne[W]);for(let ce=0;ce<ee.length;ce++){let de=ee[ce];We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce+1,0,0,Oe,Re,de.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ce+1,Qe,Oe,Re,de.image[W])}}}m(M)&&u(i.TEXTURE_CUBE_MAP),j.__version=re.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function oe(w,M,V,te,re,j){let Ue=r.convert(V.format,V.colorSpace),_e=r.convert(V.type),De=_(V.internalFormat,Ue,_e,V.colorSpace),Je=n.get(M),ve=n.get(V);if(ve.__renderTarget=M,!Je.__hasExternalTextures){let Ne=Math.max(1,M.width>>j),Ge=Math.max(1,M.height>>j);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,j,De,Ne,Ge,M.depth,0,Ue,_e,null):t.texImage2D(re,j,De,Ne,Ge,0,Ue,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Z(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,re,ve.__webglTexture,0,ie(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,re,ve.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(w,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let te=M.depthTexture,re=te&&te.isDepthTexture?te.type:null,j=x(M.stencilBuffer,re),Ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=ie(M);Z(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,j,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,w)}else{let te=M.textures;for(let re=0;re<te.length;re++){let j=te[re],Ue=r.convert(j.format,j.colorSpace),_e=r.convert(j.type),De=_(j.internalFormat,Ue,_e,j.colorSpace),Je=ie(M);V&&Z(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,De,M.width,M.height):Z(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,De,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,De,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(M.depthTexture);te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let re=te.__webglTexture,j=ie(M);if(M.depthTexture.format===gs)Z(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(M.depthTexture.format===Ps)Z(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Be(w){let M=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=te}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ee(M.__webglFramebuffer,w)}else if(V){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),he(M.__webglDepthbuffer[te],w,!1);else{let re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),he(M.__webglDepthbuffer,w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(w,M,V){let te=n.get(w);M!==void 0&&oe(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Be(w)}function ke(w){let M=w.texture,V=n.get(w),te=n.get(M);w.addEventListener("dispose",A);let re=w.textures,j=w.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[_e]=[];for(let De=0;De<M.mipmaps.length;De++)V.__webglFramebuffer[_e][De]=i.createFramebuffer()}else V.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let _e=0;_e<M.mipmaps.length;_e++)V.__webglFramebuffer[_e]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let _e=0,De=re.length;_e<De;_e++){let Je=n.get(re[_e]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Z(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _e=0;_e<re.length;_e++){let De=re[_e];V.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[_e]);let Je=r.convert(De.format,De.colorSpace),ve=r.convert(De.type),Ne=_(De.internalFormat,Je,ve,De.colorSpace,w.isXRRenderTarget===!0),Ge=ie(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,V.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),he(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),fe(i.TEXTURE_CUBE_MAP,M);for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)oe(V.__webglFramebuffer[_e][De],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De);else oe(V.__webglFramebuffer[_e],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(M)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let _e=0,De=re.length;_e<De;_e++){let Je=re[_e],ve=n.get(Je);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),fe(i.TEXTURE_2D,Je),oe(V.__webglFramebuffer,w,Je,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(Je)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_e=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),fe(_e,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)oe(V.__webglFramebuffer[De],w,M,i.COLOR_ATTACHMENT0,_e,De);else oe(V.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,_e,0);m(M)&&u(_e),t.unbindTexture()}w.depthBuffer&&Be(w)}function Pe(w){let M=w.textures;for(let V=0,te=M.length;V<te;V++){let re=M[V];if(m(re)){let j=b(w),Ue=n.get(re).__webglTexture;t.bindTexture(j,Ue),u(j),t.unbindTexture()}}}let Xe=[],L=[];function je(w){if(w.samples>0){if(Z(w)===!1){let M=w.textures,V=w.width,te=w.height,re=i.COLOR_BUFFER_BIT,j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(w),_e=M.length>1;if(_e)for(let De=0;De<M.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<M.length;De++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let Je=n.get(M[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,V,te,0,0,V,te,re,i.NEAREST),l===!0&&(Xe.length=0,L.length=0,Xe.push(i.COLOR_ATTACHMENT0+De),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Xe.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<M.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let Je=n.get(M[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ie(w){return Math.min(s.maxSamples,w.samples)}function Z(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ne(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function ye(w,M){let V=w.colorSpace,te=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Ni&&V!==ni&&(lt.getTransfer(V)===ht?(te!==nn||re!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function se(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=U,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=xe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Z}function L0(i,e){function t(n,s=ni){let r,a=lt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===$l)return i.RGB;if(n===nn)return i.RGBA;if(n===Yl)return i.LUMINANCE;if(n===Zl)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===ro)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===oo)return i.RGBA_INTEGER;if(n===Sr||n===br||n===Er||n===Tr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===So||n===bo||n===Eo||n===To||n===wo||n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===Io||n===Po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wr)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Lo||n===Uo||n===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:U0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,v=new yc,m=t.getContextAttributes(),u=null,b=null,_=[],x=[],I=new Te,R=null,A=new Vt;A.viewport=new bt;let P=new Vt;P.viewport=new bt;let S=[A,P],y=new Xa,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=_[Y];return ae===void 0&&(ae=new _s,_[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=_[Y];return ae===void 0&&(ae=new _s,_[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=_[Y];return ae===void 0&&(ae=new _s,_[Y]=ae),ae.getHandSpace()};function E(Y){let ae=x.indexOf(Y.inputSource);if(ae===-1)return;let oe=_[ae];oe!==void 0&&(oe.update(Y.inputSource,Y.frame,c||a),oe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<_.length;Y++){let ae=x[Y];ae!==null&&(x[Y]=null,_[Y].disconnect(ae))}C=null,B=null,v.reset(),e.setRenderTarget(u),p=null,f=null,d=null,s=null,b=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,he=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Ps:gs,he=m.stencil?Is:vi);let Be={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Bn(f.textureWidth,f.textureHeight,{format:nn,type:kn,depthTexture:new lr(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Bn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let ae=0;ae<Y.removed.length;ae++){let oe=Y.removed[ae],he=x.indexOf(oe);he>=0&&(x[he]=null,_[he].disconnect(oe))}for(let ae=0;ae<Y.added.length;ae++){let oe=Y.added[ae],he=x.indexOf(oe);if(he===-1){for(let Be=0;Be<_.length;Be++)if(Be>=x.length){x.push(oe),he=Be;break}else if(x[Be]===null){x[Be]=oe,he=Be;break}if(he===-1)break}let Ee=_[he];Ee&&Ee.connect(oe)}}let U=new k,$=new k;function F(Y,ae,oe){U.setFromMatrixPosition(ae.matrixWorld),$.setFromMatrixPosition(oe.matrixWorld);let he=U.distanceTo($),Ee=ae.projectionMatrix.elements,Be=oe.projectionMatrix.elements,xe=Ee[14]/(Ee[10]-1),ke=Ee[14]/(Ee[10]+1),Pe=(Ee[9]+1)/Ee[5],Xe=(Ee[9]-1)/Ee[5],L=(Ee[8]-1)/Ee[0],je=(Be[8]+1)/Be[0],ie=xe*L,Z=xe*je,ne=he/(-L+je),ye=ne*-L;if(ae.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ye),Y.translateZ(ne),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ee[10]===-1)Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let se=xe+ne,w=ke+ne,M=ie-ye,V=Z+(he-ye),te=Pe*ke/w*se,re=Xe*ke/w*se;Y.projectionMatrix.makePerspective(M,V,te,re,se,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function O(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ae=Y.near,oe=Y.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),y.near=P.near=A.near=ae,y.far=P.far=A.far=oe,(C!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,B=y.far),A.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,y.layers.mask=A.layers.mask|P.layers.mask;let he=Y.parent,Ee=y.cameras;O(y,he);for(let Be=0;Be<Ee.length;Be++)O(Ee[Be],he);Ee.length===2?F(y,A,P):y.projectionMatrix.copy(A.projectionMatrix),le(Y,y,he)};function le(Y,ae,oe){oe===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(oe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let pe=null;function fe(Y,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let he=!1;oe.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let xe=0;xe<oe.length;xe++){let ke=oe[xe],Pe=null;if(p!==null)Pe=p.getViewport(ke);else{let L=d.getViewSubImage(f,ke);Pe=L.viewport,xe===0&&(e.setRenderTargetTextures(b,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(b))}let Xe=S[xe];Xe===void 0&&(Xe=new Vt,Xe.layers.enable(xe),Xe.viewport=new bt,S[xe]=Xe),Xe.matrix.fromArray(ke.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ke.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),xe===0&&(y.matrix.copy(Xe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(Xe)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let xe=d.getDepthInformation(oe[0]);xe&&xe.isValid&&xe.texture&&v.init(e,xe,s.renderState)}}for(let oe=0;oe<_.length;oe++){let he=x[oe],Ee=_[oe];he!==null&&Ee!==void 0&&Ee.update(he,ae,c||a)}pe&&pe(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Ce=new Pu;Ce.setAnimationLoop(fe),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}},qi=new On,F0=new xt;function N0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,nc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Jt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Jt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=e.get(u),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,qi.copy(x),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=_*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let b=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let x=_.program;n.uniformBlockBinding(b,x)}function c(b,_){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let I=_.program;n.updateUBOMapping(b,I);let R=e.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){let _=d();b.__bindingPointIndex=_;let x=i.createBuffer(),I=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],x=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,A=x.length;R<A;R++){let P=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,y=P.length;S<y;S++){let C=P[S];if(p(C,R,S,I)===!0){let B=C.__offset,E=Array.isArray(C.value)?C.value:[C.value],D=0;for(let G=0;G<E.length;G++){let U=E[G],$=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,B+D,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,_,x,I){let R=b.value,A=_+"_"+x;if(I[A]===void 0)return typeof R=="number"||typeof R=="boolean"?I[A]=R:I[A]=R.clone(),!0;{let P=I[A];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return I[A]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(b){let _=b.uniforms,x=0,I=16;for(let A=0,P=_.length;A<P;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,C=S.length;y<C;y++){let B=S[y],E=Array.isArray(B.value)?B.value:[B.value];for(let D=0,G=E.length;D<G;D++){let U=E[D],$=v(U),F=x%I,O=F%$.boundary,le=F+O;x+=O,le!==0&&I-le<$.storage&&(x+=I-le),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=$.storage}}}let R=x%I;return R>0&&(x+=I-R),b.__size=x,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Ho=class{constructor(e={}){let{canvas:t=Kh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,I=!1;this._outputColorSpace=Gt;let R=0,A=0,P=null,S=-1,y=null,C=new bt,B=new bt,E=null,D=new nt(0),G=0,U=t.width,$=t.height,F=1,O=null,le=null,pe=new bt(0,0,U,$),fe=new bt(0,0,U,$),Ce=!1,Y=new or,ae=!1,oe=!1,he=new xt,Ee=new xt,Be=new k,xe=new bt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Xe(){return P===null?F:1}let L=n;function je(T,X){return t.getContext(T,X)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let X="webgl2";if(L=je(X,T),L===null)throw je(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ie,Z,ne,ye,se,w,M,V,te,re,j,Ue,_e,De,Je,ve,Ne,Ge,Oe,Re,Qe,We,ot,z;function Ae(){ie=new tg(L),ie.init(),We=new L0(L,ie),Z=new Ym(L,ie,e,We),ne=new I0(L,ie),Z.reverseDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ye=new sg(L),se=new v0,w=new P0(L,ie,ne,se,Z,We,ye),M=new Km(x),V=new eg(x),te=new hf(L),ot=new qm(L,te),re=new ng(L,te,ye,ot),j=new ag(L,re,te,ye),Oe=new rg(L,Z,w),ve=new Zm(se),Ue=new g0(x,M,V,ie,Z,ot,ve),_e=new N0(x,se),De=new y0,Je=new T0(ie),Ge=new Xm(x,M,V,ne,j,p,l),Ne=new C0(x,j,Z),z=new B0(L,ye,Z,ne),Re=new $m(L,ie,ye),Qe=new ig(L,ie,ye),ye.programs=Ue.programs,x.capabilities=Z,x.extensions=ie,x.properties=se,x.renderLists=De,x.shadowMap=Ne,x.state=ne,x.info=ye}Ae();let ee=new _c(x,L);this.xr=ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(U,$,!1))},this.getSize=function(T){return T.set(U,$)},this.setSize=function(T,X,K=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,$=X,t.width=Math.floor(T*F),t.height=Math.floor(X*F),K===!0&&(t.style.width=T+"px",t.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(U*F,$*F).floor()},this.setDrawingBufferSize=function(T,X,K){U=T,$=X,F=K,t.width=Math.floor(T*K),t.height=Math.floor(X*K),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,X,K,J){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,X,K,J),ne.viewport(C.copy(pe).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,X,K,J){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,X,K,J),ne.scissor(B.copy(fe).multiplyScalar(F).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){ne.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){O=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,K=!0){let J=0;if(T){let H=!1;if(P!==null){let ge=P.texture.format;H=ge===oo||ge===ao||ge===ro}if(H){let ge=P.texture.type,we=ge===kn||ge===vi||ge===Rs||ge===Is||ge===io||ge===so,Fe=Ge.getClearColor(),N=Ge.getClearAlpha(),q=Fe.r,Q=Fe.g,ue=Fe.b;we?(g[0]=q,g[1]=Q,g[2]=ue,g[3]=N,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=q,v[1]=Q,v[2]=ue,v[3]=N,L.clearBufferiv(L.COLOR,0,v))}else J|=L.COLOR_BUFFER_BIT}X&&(J|=L.DEPTH_BUFFER_BIT),K&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ge.dispose(),De.dispose(),Je.dispose(),se.dispose(),M.dispose(),V.dispose(),j.dispose(),ot.dispose(),z.dispose(),Ue.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",pt),ee.removeEventListener("sessionend",yt),_t.stop()};function W(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=ye.autoReset,X=Ne.enabled,K=Ne.autoUpdate,J=Ne.needsUpdate,H=Ne.type;Ae(),ye.autoReset=T,Ne.enabled=X,Ne.autoUpdate=K,Ne.needsUpdate=J,Ne.type=H}function de(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let X=T.target;X.removeEventListener("dispose",be),qe(X)}function qe(T){$e(T),se.remove(T)}function $e(T){let X=se.get(T).programs;X!==void 0&&(X.forEach(function(K){Ue.releaseProgram(K)}),T.isShaderMaterial&&Ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,K,J,H,ge){X===null&&(X=ke);let we=H.isMesh&&H.matrixWorld.determinant()<0,Fe=Zi(T,X,K,J,H);ne.setMaterial(J,we);let N=K.index,q=1;if(J.wireframe===!0){if(N=re.getWireframeAttribute(K),N===void 0)return;q=2}let Q=K.drawRange,ue=K.attributes.position,me=Q.start*q,Me=(Q.start+Q.count)*q;ge!==null&&(me=Math.max(me,ge.start*q),Me=Math.min(Me,(ge.start+ge.count)*q)),N!==null?(me=Math.max(me,0),Me=Math.min(Me,N.count)):ue!=null&&(me=Math.max(me,0),Me=Math.min(Me,ue.count));let Ve=Me-me;if(Ve<0||Ve===1/0)return;ot.setup(H,J,Fe,K,N);let Ze,Ye=Re;if(N!==null&&(Ze=te.get(N),Ye=Qe,Ye.setIndex(Ze)),H.isMesh)J.wireframe===!0?(ne.setLineWidth(J.wireframeLinewidth*Xe()),Ye.setMode(L.LINES)):Ye.setMode(L.TRIANGLES);else if(H.isLine){let He=J.linewidth;He===void 0&&(He=1),ne.setLineWidth(He*Xe()),H.isLineSegments?Ye.setMode(L.LINES):H.isLineLoop?Ye.setMode(L.LINE_LOOP):Ye.setMode(L.LINE_STRIP)}else H.isPoints?Ye.setMode(L.POINTS):H.isSprite&&Ye.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,Mt=H._multiDrawCounts,rt=H._multiDrawCount,Ft=N?te.get(N).bytesPerElement:1,Pn=se.get(J).currentProgram.getUniforms();for(let Ot=0;Ot<rt;Ot++)Pn.setValue(L,"_gl_DrawID",Ot),Ye.render(He[Ot]/Ft,Mt[Ot])}else if(H.isInstancedMesh)Ye.renderInstances(me,Ve,H.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Mt=Math.min(K.instanceCount,He);Ye.renderInstances(me,Ve,Mt)}else Ye.render(me,Ve)};function Se(T,X,K){T.transparent===!0&&T.side===Ut&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,Vn(T,X,K),T.side=cn,T.needsUpdate=!0,Vn(T,X,K),T.side=Ut):Vn(T,X,K)}this.compile=function(T,X,K=null){K===null&&(K=T),u=Je.get(K),u.init(X),_.push(u),K.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),T!==K&&T.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let J=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){let Fe=ge[we];Se(Fe,K,H),J.add(Fe)}else Se(ge,K,H),J.add(ge)}),u=_.pop(),J},this.compileAsync=function(T,X,K=null){let J=this.compile(T,X,K);return new Promise(H=>{function ge(){if(J.forEach(function(we){se.get(we).currentProgram.isReady()&&J.delete(we)}),J.size===0){H(T);return}setTimeout(ge,10)}ie.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ze=null;function et(T){ze&&ze(T)}function pt(){_t.stop()}function yt(){_t.start()}let _t=new Pu;_t.setAnimationLoop(et),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(T){ze=T,ee.setAnimationLoop(T),T===null?_t.stop():_t.start()},ee.addEventListener("sessionstart",pt),ee.addEventListener("sessionend",yt),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(X),X=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,X,P),u=Je.get(T,_.length),u.init(X),_.push(u),Ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Y.setFromProjectionMatrix(Ee),oe=this.localClippingEnabled,ae=ve.init(this.clippingPlanes,oe),m=De.get(T,b.length),m.init(),b.push(m),ee.enabled===!0&&ee.isPresenting===!0){let ge=x.xr.getDepthSensingMesh();ge!==null&&Et(ge,X,-1/0,x.sortObjects)}Et(T,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(O,le),Pe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Pe&&Ge.addToRenderList(m,T),this.info.render.frame++,ae===!0&&ve.beginShadows();let K=u.state.shadowsArray;Ne.render(K,T,X),ae===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(u.setupLights(),X.isArrayCamera){let ge=X.cameras;if(H.length>0)for(let we=0,Fe=ge.length;we<Fe;we++){let N=ge[we];Mi(J,H,T,N)}Pe&&Ge.render(T);for(let we=0,Fe=ge.length;we<Fe;we++){let N=ge[we];qt(m,T,N,N.viewport)}}else H.length>0&&Mi(J,H,T,X),Pe&&Ge.render(T),qt(m,T,X);P!==null&&A===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(x,T,X),ot.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(u=_[_.length-1],ae===!0&&ve.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Et(T,X,K,J){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){J&&xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ee);let we=j.update(T),Fe=T.material;Fe.visible&&m.push(T,we,Fe,K,xe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let we=j.update(T),Fe=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xe.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),xe.copy(we.boundingSphere.center)),xe.applyMatrix4(T.matrixWorld).applyMatrix4(Ee)),Array.isArray(Fe)){let N=we.groups;for(let q=0,Q=N.length;q<Q;q++){let ue=N[q],me=Fe[ue.materialIndex];me&&me.visible&&m.push(T,we,me,K,xe.z,ue)}}else Fe.visible&&m.push(T,we,Fe,K,xe.z,null)}}let ge=T.children;for(let we=0,Fe=ge.length;we<Fe;we++)Et(ge[we],X,K,J)}function qt(T,X,K,J){let H=T.opaque,ge=T.transmissive,we=T.transparent;u.setupLightsView(K),ae===!0&&ve.setGlobalState(x.clippingPlanes,K),J&&ne.viewport(C.copy(J)),H.length>0&&Rn(H,X,K),ge.length>0&&Rn(ge,X,K),we.length>0&&Rn(we,X,K),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Mi(T,X,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new Bn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?yn:kn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ge=u.state.transmissionRenderTarget[J.id],we=J.viewport||C;ge.setSize(we.z*x.transmissionResolutionScale,we.w*x.transmissionResolutionScale);let Fe=x.getRenderTarget();x.setRenderTarget(ge),x.getClearColor(D),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Pe&&Ge.render(K);let N=x.toneMapping;x.toneMapping=An;let q=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),ae===!0&&ve.setGlobalState(x.clippingPlanes,J),Rn(T,K,J),w.updateMultisampleRenderTarget(ge),w.updateRenderTargetMipmap(ge),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let ue=0,me=X.length;ue<me;ue++){let Me=X[ue],Ve=Me.object,Ze=Me.geometry,Ye=Me.material,He=Me.group;if(Ye.side===Ut&&Ve.layers.test(J.layers)){let Mt=Ye.side;Ye.side=Jt,Ye.needsUpdate=!0,Si(Ve,K,J,Ze,Ye,He),Ye.side=Mt,Ye.needsUpdate=!0,Q=!0}}Q===!0&&(w.updateMultisampleRenderTarget(ge),w.updateRenderTargetMipmap(ge))}x.setRenderTarget(Fe),x.setClearColor(D,G),q!==void 0&&(J.viewport=q),x.toneMapping=N}function Rn(T,X,K){let J=X.isScene===!0?X.overrideMaterial:null;for(let H=0,ge=T.length;H<ge;H++){let we=T[H],Fe=we.object,N=we.geometry,q=we.group,Q=we.material;Q.allowOverride===!0&&J!==null&&(Q=J),Fe.layers.test(K.layers)&&Si(Fe,X,K,N,Q,q)}}function Si(T,X,K,J,H,ge){T.onBeforeRender(x,X,K,J,H,ge),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(x,X,K,J,T,ge),H.transparent===!0&&H.side===Ut&&H.forceSinglePass===!1?(H.side=Jt,H.needsUpdate=!0,x.renderBufferDirect(K,X,J,H,T,ge),H.side=cn,H.needsUpdate=!0,x.renderBufferDirect(K,X,J,H,T,ge),H.side=Ut):x.renderBufferDirect(K,X,J,H,T,ge),T.onAfterRender(x,X,K,J,H,ge)}function Vn(T,X,K){X.isScene!==!0&&(X=ke);let J=se.get(T),H=u.state.lights,ge=u.state.shadowsArray,we=H.state.version,Fe=Ue.getParameters(T,H.state,ge,X,K),N=Ue.getProgramCacheKey(Fe),q=J.programs;J.environment=T.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(T.isMeshStandardMaterial?V:M).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,q===void 0&&(T.addEventListener("dispose",be),q=new Map,J.programs=q);let Q=q.get(N);if(Q!==void 0){if(J.currentProgram===Q&&J.lightsStateVersion===we)return bi(T,Fe),Q}else Fe.uniforms=Ue.getUniforms(T),T.onBeforeCompile(Fe,x),Q=Ue.acquireProgram(Fe,N),q.set(N,Q),J.uniforms=Fe.uniforms;let ue=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ue.clippingPlanes=ve.uniform),bi(T,Fe),J.needsLights=Ki(T),J.lightsStateVersion=we,J.needsLights&&(ue.ambientLightColor.value=H.state.ambient,ue.lightProbe.value=H.state.probe,ue.directionalLights.value=H.state.directional,ue.directionalLightShadows.value=H.state.directionalShadow,ue.spotLights.value=H.state.spot,ue.spotLightShadows.value=H.state.spotShadow,ue.rectAreaLights.value=H.state.rectArea,ue.ltc_1.value=H.state.rectAreaLTC1,ue.ltc_2.value=H.state.rectAreaLTC2,ue.pointLights.value=H.state.point,ue.pointLightShadows.value=H.state.pointShadow,ue.hemisphereLights.value=H.state.hemi,ue.directionalShadowMap.value=H.state.directionalShadowMap,ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ue.spotShadowMap.value=H.state.spotShadowMap,ue.spotLightMatrix.value=H.state.spotLightMatrix,ue.spotLightMap.value=H.state.spotLightMap,ue.pointShadowMap.value=H.state.pointShadowMap,ue.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Q,J.uniformsList=null,Q}function In(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Ds.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function bi(T,X){let K=se.get(T);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function Zi(T,X,K,J,H){X.isScene!==!0&&(X=ke),w.resetTextureUnits();let ge=X.fog,we=J.isMeshStandardMaterial?X.environment:null,Fe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ni,N=(J.isMeshStandardMaterial?V:M).get(J.envMap||we),q=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Q=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ue=!!K.morphAttributes.position,me=!!K.morphAttributes.normal,Me=!!K.morphAttributes.color,Ve=An;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=x.toneMapping);let Ze=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ye=Ze!==void 0?Ze.length:0,He=se.get(J),Mt=u.state.lights;if(ae===!0&&(oe===!0||T!==y)){let $t=T===y&&J.id===S;ve.setState(J,T,$t)}let rt=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Mt.state.version||He.outputColorSpace!==Fe||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==N||J.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ve.numPlanes||He.numIntersection!==ve.numIntersection)||He.vertexAlphas!==q||He.vertexTangents!==Q||He.morphTargets!==ue||He.morphNormals!==me||He.morphColors!==Me||He.toneMapping!==Ve||He.morphTargetsCount!==Ye)&&(rt=!0):(rt=!0,He.__version=J.version);let Ft=He.currentProgram;rt===!0&&(Ft=Vn(J,X,H));let Pn=!1,Ot=!1,Ln=!1,vt=Ft.getUniforms(),fn=He.uniforms;if(ne.useProgram(Ft.program)&&(Pn=!0,Ot=!0,Ln=!0),J.id!==S&&(S=J.id,Ot=!0),Pn||y!==T){ne.buffers.depth.getReversed()?(he.copy(T.projectionMatrix),jh(he),Qh(he),vt.setValue(L,"projectionMatrix",he)):vt.setValue(L,"projectionMatrix",T.projectionMatrix),vt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Qt=vt.map.cameraPosition;Qt!==void 0&&Qt.setValue(L,Be.setFromMatrixPosition(T.matrixWorld)),Z.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&vt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ot=!0,Ln=!0)}if(H.isSkinnedMesh){vt.setOptional(L,H,"bindMatrix"),vt.setOptional(L,H,"bindMatrixInverse");let $t=H.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),vt.setValue(L,"boneTexture",$t.boneTexture,w))}H.isBatchedMesh&&(vt.setOptional(L,H,"batchingTexture"),vt.setValue(L,"batchingTexture",H._matricesTexture,w),vt.setOptional(L,H,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",H._indirectTexture,w),vt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",H._colorsTexture,w));let pn=K.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Oe.update(H,K,Ft),(Ot||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,vt.setValue(L,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(fn.envMap.value=N,fn.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),Ot&&(vt.setValue(L,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&Wn(fn,Ln),ge&&J.fog===!0&&_e.refreshFogUniforms(fn,ge),_e.refreshMaterialUniforms(fn,J,F,$,u.state.transmissionRenderTarget[T.id]),Ds.upload(L,In(He),fn,w)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ds.upload(L,In(He),fn,w),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&vt.setValue(L,"center",H.center),vt.setValue(L,"modelViewMatrix",H.modelViewMatrix),vt.setValue(L,"normalMatrix",H.normalMatrix),vt.setValue(L,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let $t=J.uniformsGroups;for(let Qt=0,qo=$t.length;Qt<qo;Qt++){let Ti=$t[Qt];z.update(Ti,Ft),z.bind(Ti,Ft)}}return Ft}function Wn(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Ki(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,X,K){let J=se.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),se.get(T.texture).__webglTexture=X,se.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let K=se.get(T);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};let Ei=L.createFramebuffer();this.setRenderTarget=function(T,X=0,K=0){P=T,R=X,A=K;let J=!0,H=null,ge=!1,we=!1;if(T){let N=se.get(T);if(N.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(N.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(N.__hasExternalTextures)w.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ue=T.depthTexture;if(N.__boundDepthTexture!==ue){if(ue!==null&&se.has(ue)&&(T.width!==ue.image.width||T.height!==ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let q=T.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(we=!0);let Q=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Q[X])?H=Q[X][K]:H=Q[X],ge=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?H=se.get(T).__webglMultisampledFramebuffer:Array.isArray(Q)?H=Q[K]:H=Q,C.copy(T.viewport),B.copy(T.scissor),E=T.scissorTest}else C.copy(pe).multiplyScalar(F).floor(),B.copy(fe).multiplyScalar(F).floor(),E=Ce;if(K!==0&&(H=Ei),ne.bindFramebuffer(L.FRAMEBUFFER,H)&&J&&ne.drawBuffers(T,H),ne.viewport(C),ne.scissor(B),ne.setScissorTest(E),ge){let N=se.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,N.__webglTexture,K)}else if(we){let N=se.get(T.texture),q=X;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,N.__webglTexture,K,q)}else if(T!==null&&K!==0){let N=se.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,N.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(T,X,K,J,H,ge,we){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){ne.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let N=T.texture,q=N.format,Q=N.type;if(!Z.textureFormatReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-J&&K>=0&&K<=T.height-H&&L.readPixels(X,K,J,H,We.convert(q),We.convert(Q),ge)}finally{let N=P!==null?se.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,N)}}},this.readRenderTargetPixelsAsync=async function(T,X,K,J,H,ge,we){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe)if(X>=0&&X<=T.width-J&&K>=0&&K<=T.height-H){ne.bindFramebuffer(L.FRAMEBUFFER,Fe);let N=T.texture,q=N.format,Q=N.type;if(!Z.textureFormatReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),L.readPixels(X,K,J,H,We.convert(q),We.convert(Q),0);let me=P!==null?se.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,me);let Me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jh(L,Me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.deleteBuffer(ue),L.deleteSync(Me),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,K=0){let J=Math.pow(2,-K),H=Math.floor(T.image.width*J),ge=Math.floor(T.image.height*J),we=X!==null?X.x:0,Fe=X!==null?X.y:0;w.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,we,Fe,H,ge),ne.unbindTexture()};let gt=L.createFramebuffer(),ii=L.createFramebuffer();this.copyTextureToTexture=function(T,X,K=null,J=null,H=0,ge=null){ge===null&&(H!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=H,H=0):ge=0);let we,Fe,N,q,Q,ue,me,Me,Ve,Ze=T.isCompressedTexture?T.mipmaps[ge]:T.image;if(K!==null)we=K.max.x-K.min.x,Fe=K.max.y-K.min.y,N=K.isBox3?K.max.z-K.min.z:1,q=K.min.x,Q=K.min.y,ue=K.isBox3?K.min.z:0;else{let pn=Math.pow(2,-H);we=Math.floor(Ze.width*pn),Fe=Math.floor(Ze.height*pn),T.isDataArrayTexture?N=Ze.depth:T.isData3DTexture?N=Math.floor(Ze.depth*pn):N=1,q=0,Q=0,ue=0}J!==null?(me=J.x,Me=J.y,Ve=J.z):(me=0,Me=0,Ve=0);let Ye=We.convert(X.format),He=We.convert(X.type),Mt;X.isData3DTexture?(w.setTexture3D(X,0),Mt=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(w.setTexture2DArray(X,0),Mt=L.TEXTURE_2D_ARRAY):(w.setTexture2D(X,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let rt=L.getParameter(L.UNPACK_ROW_LENGTH),Ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ot=L.getParameter(L.UNPACK_SKIP_ROWS),Ln=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ze.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ze.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,q),L.pixelStorei(L.UNPACK_SKIP_ROWS,Q),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ue);let vt=T.isDataArrayTexture||T.isData3DTexture,fn=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let pn=se.get(T),$t=se.get(X),Qt=se.get(pn.__renderTarget),qo=se.get($t.__renderTarget);ne.bindFramebuffer(L.READ_FRAMEBUFFER,Qt.__webglFramebuffer),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let Ti=0;Ti<N;Ti++)vt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(T).__webglTexture,H,ue+Ti),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(X).__webglTexture,ge,Ve+Ti)),L.blitFramebuffer(q,Q,we,Fe,me,Me,we,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||se.has(T)){let pn=se.get(T),$t=se.get(X);ne.bindFramebuffer(L.READ_FRAMEBUFFER,gt),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,ii);for(let Qt=0;Qt<N;Qt++)vt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,H,ue+Qt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,H),fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,ge,Ve+Qt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,ge),H!==0?L.blitFramebuffer(q,Q,we,Fe,me,Me,we,Fe,L.COLOR_BUFFER_BIT,L.NEAREST):fn?L.copyTexSubImage3D(Mt,ge,me,Me,Ve+Qt,q,Q,we,Fe):L.copyTexSubImage2D(Mt,ge,me,Me,q,Q,we,Fe);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Mt,ge,me,Me,Ve,we,Fe,N,Ye,He,Ze.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,ge,me,Me,Ve,we,Fe,N,Ye,Ze.data):L.texSubImage3D(Mt,ge,me,Me,Ve,we,Fe,N,Ye,He,Ze):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,me,Me,we,Fe,Ye,He,Ze.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,me,Me,Ze.width,Ze.height,Ye,Ze.data):L.texSubImage2D(L.TEXTURE_2D,ge,me,Me,we,Fe,Ye,He,Ze);L.pixelStorei(L.UNPACK_ROW_LENGTH,rt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ln),ge===0&&X.generateMipmaps&&L.generateMipmap(Mt),ne.unbindTexture()},this.copyTextureToTexture3D=function(T,X,K=null,J=null,H=0){return Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,X,K,J,H)},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ne.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,ne.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var rn=6.4,_n=7.2,Cn=.34,Dt=rn*.97,jt=_n*.97,H0=1.18,k0=1.54,xi=8,z0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77],zo=28,Sc=127;function ct(i,e,t){return i<e?e:i>t?t:i}function zu(i,e,t){let n=ct((t-i)/(e-i),0,1);return n*n*(3-2*n)}function G0(i){let e=ct(i,0,5),t=[0,0,0,0,0,0],n=Math.min(4,Math.floor(e)),s=zu(0,1,e-n);return t[n]=1-s,t[n+1]=s,t}var Nu=[{eye:[-7.55,5.45,8.65],target:[.18,.14,.14],fov:41},{eye:[-6.85,5.75,8.3],target:[.18,.22,.18],fov:41},{eye:[-9.15,5.1,6.75],target:[.22,.54,.2],fov:41},{eye:[-6.95,4.4,8.15],target:[.18,.3,.22],fov:41},{eye:[-4.45,8.65,8],target:[.14,.16,.22],fov:40},{eye:[-6.85,5.2,9.75],target:[.2,.48,.5],fov:41}];function V0(i,e=0,t=0){let n=ct(i,0,5),s=Math.min(4,Math.floor(n)),r=Math.min(5,s+1),a=zu(0,1,n-s),o=Nu[s],l=Nu[r],c=[o.target[0]+(l.target[0]-o.target[0])*a,o.target[1]+(l.target[1]-o.target[1])*a,o.target[2]+(l.target[2]-o.target[2])*a],h=o.eye[0]+(l.eye[0]-o.eye[0])*a,d=o.eye[1]+(l.eye[1]-o.eye[1])*a,f=o.eye[2]+(l.eye[2]-o.eye[2])*a;if(Math.abs(e)>1e-5||Math.abs(t)>1e-5){let p=h-c[0],g=d-c[1],v=f-c[2],m=Math.hypot(p,g,v),u=Math.atan2(p,v)+e,b=Math.asin(ct(g/Math.max(m,1e-5),-.95,.95)),_=ct(b+t,.16,1.32),x=Math.cos(_);h=c[0]+m*x*Math.sin(u),d=c[1]+m*Math.sin(_),f=c[2]+m*x*Math.cos(u)}return{eye:[h,d,f],target:c,fov:o.fov+(l.fov-o.fov)*a}}function Vo(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function W0(i,e,t,n,s,r=!0){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),l=new bs(a);l.minFilter=Lt,l.magFilter=Lt,l.generateMipmaps=!1,l.colorSpace=Gt;let c=new Ms({map:l,transparent:!0,depthTest:r,depthWrite:!1}),h=new rr(c);return h.scale.set(t,n,1),h.renderOrder=s,{sprite:h,canvas:a,ctx:o,texture:l,lastKey:""}}function bc(i,e,t,n,s,r=cn){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),l=new bs(a);l.minFilter=Lt,l.magFilter=Lt,l.generateMipmaps=!1,l.colorSpace=Gt;let c=new tn(t,n),h=new Ct({map:l,transparent:!0,depthTest:!0,depthWrite:!1,side:r}),d=new at(c,h);return d.renderOrder=s,{mesh:d,canvas:a,ctx:o,texture:l,lastKey:""}}function X0(i){let e=i.trim();return e.toUpperCase().startsWith("DC")?"DC":e.includes(" ")&&e.endsWith("Hz")?e.split(" ")[0]:e}function Bu(i,e,t,n=!1){let s=`${e}|${t}|${n?1:0}`;if(i.lastKey===s)return;i.lastKey=s;let{ctx:r,canvas:a}=i,o=a.width,l=a.height;r.clearRect(0,0,o,l);let c=6;Vo(r,c,c,o-c*2,l-c*2,18),t==="brightest"?(r.fillStyle="rgba(7, 40, 68, 0.96)",r.fill(),r.lineWidth=n?6:4.5,r.strokeStyle=n?"#f0f9ff":"#38bdf8",r.stroke()):t==="darkest"?(r.fillStyle="rgba(7, 11, 20, 0.82)",r.fill(),r.lineWidth=n?4.5:2,r.strokeStyle=n?"#94a3b8":"rgba(71, 85, 105, 0.36)",r.stroke()):(r.fillStyle="rgba(10, 18, 34, 0.88)",r.fill(),r.lineWidth=n?4.5:2.5,r.strokeStyle=n?"#7dd3fc":"rgba(148, 184, 224, 0.34)",r.stroke());let h=e.length<=2?48:e.length<=4?40:31;r.font=`700 ${h}px "JetBrains Mono", ui-monospace, monospace`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=t==="brightest"?"#f8fafc":t==="darkest"?"#64748b":"#cbd5e1",r.fillText(e,o*.5,l*.52),i.texture.needsUpdate=!0}function Ou(i,e,t){let n=`${e}|${t}`;if(i.lastKey===n)return;i.lastKey=n;let{ctx:s,canvas:r}=i,a=r.width,o=r.height;s.clearRect(0,0,a,o),Vo(s,5,5,a-10,o-10,14),t==="pos"?(s.fillStyle="rgba(8, 30, 52, 0.90)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(56, 189, 248, 0.80)",s.stroke(),s.fillStyle="#bae6fd"):t==="neg"?(s.fillStyle="rgba(44, 18, 22, 0.90)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(251, 146, 60, 0.80)",s.stroke(),s.fillStyle="#fed7aa"):(s.fillStyle="rgba(10, 17, 30, 0.72)",s.fill(),s.lineWidth=2,s.strokeStyle="rgba(100, 116, 139, 0.34)",s.stroke(),s.fillStyle="#64748b"),s.font='700 34px "JetBrains Mono", ui-monospace, monospace',s.textAlign="center",s.textBaseline="middle",s.fillText(`S${e+1}`,a*.5,o*.53),i.texture.needsUpdate=!0}function q0(i,e,t,n){let s=t>=99.95?"99.9%":`${t.toFixed(1)}%`,r=`${e}|${s}|${n}`;if(i.lastKey===r)return;i.lastKey=r;let{ctx:a,canvas:o}=i,l=o.width,c=o.height;a.clearRect(0,0,l,c);let h=n==="locked",d=8;Vo(a,d,d,l-d*2,c-d*2,22),a.fillStyle=h?"rgba(6, 26, 48, 0.94)":"rgba(10, 16, 30, 0.88)",a.fill(),a.lineWidth=h?4.5:3,a.strokeStyle=h?"#38bdf8":"rgba(148, 184, 224, 0.42)",a.stroke(),a.textAlign="center",a.textBaseline="middle",a.font='700 22px "JetBrains Mono", ui-monospace, monospace',a.fillStyle=h?"#38bdf8":"#94a3b8",a.fillText(h?"MOST LIGHT \xB7 PREDICTION":n==="blank"?"BLANK SLAB (\u03B3=0) \xB7 NO WEIGHTS":"PEAK LIGHT \xB7 FLAT",l*.5,c*.28);let f=n==="blank"?`raw peak ${e} \xB7 ${s}`:`${e}  \xB7  ${s}`,p=f.length<=12?44:f.length<=17?36:30;a.font=`700 ${p}px "JetBrains Mono", ui-monospace, monospace`,a.fillStyle=h?"#f8fafc":"#cbd5e1",a.fillText(f,l*.5,c*.69),i.texture.needsUpdate=!0}function Hu(i,e,t){let n=`${e}|${t?1:0}`;if(i.lastKey===n)return;i.lastKey=n;let{ctx:s,canvas:r}=i,a=r.width,o=r.height;s.clearRect(0,0,a,o);let l=8;Vo(s,l,l,a-l*2,o-l*2,24),s.fillStyle=t?"rgba(6, 28, 25, 0.94)":"rgba(12, 18, 32, 0.88)",s.fill(),s.lineWidth=t?4.5:3,s.strokeStyle=t?"rgba(52, 211, 153, 0.92)":"rgba(148, 163, 184, 0.44)",s.stroke();let c,h,d;t?e==="image"?(c="AI MODEL WEIGHTS \xB7 \u0394n(x, z) MASK",h="Handwriting Recognition Model",d="Pre-calculated weights compiled as optical mask"):e==="audio"?(c="AI MODEL WEIGHTS \xB7 \u0394n(x, z) MASK",h="Audio Filterbank Model (DCT-II)",d="Pre-calculated weights compiled as optical mask"):(c="AI MODEL WEIGHTS \xB7 \u0394n(x, z) MASK",h="Next-Token Projection Model",d="Pre-calculated weights compiled as optical mask"):(c="BLANK CRYSTAL (\u03B3 = 0) \xB7 NO WEIGHTS",h="No AI Model Weights Projected",d="Toggle Compiled (\u03B3=1) to project \u0394n(x, z) mask"),s.textAlign="center",s.textBaseline="middle",s.font='700 26px "JetBrains Mono", ui-monospace, monospace',s.fillStyle=t?"#34d399":"#94a3b8",s.fillText(c,a*.5,o*.23),s.font='700 42px "Inter", -apple-system, BlinkMacSystemFont, sans-serif',s.fillStyle=t?"#f8fafc":"#cbd5e1",s.fillText(h,a*.5,o*.54),s.font='600 24px "JetBrains Mono", ui-monospace, monospace',s.fillStyle=t?"#a7f3d0":"#94a3b8",s.fillText(d,a*.5,o*.81),i.texture.needsUpdate=!0}var sn=`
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
`;function $0(){let i=rn*.5,e=_n*.5,t=.22,n=new ws;n.moveTo(-i+t,-e),n.lineTo(i-t,-e),n.lineTo(i,-e+t),n.lineTo(i,e-t),n.lineTo(i-t,e),n.lineTo(-i+t,e),n.lineTo(-i,e-t),n.lineTo(-i,-e+t),n.closePath();let s=new vr(n,{depth:Cn-.08,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:1});return s.rotateX(Math.PI*.5),s.translate(0,-.04,0),s.computeVertexNormals(),s}function ku(i,e){let t=i.length;for(let n=0;n<t;n++)e[n]=Ac(i[n])}var Go=class{constructor(e,t){this.kind="webgl";this.disposables=[];this.texNx=2;this.texNz=2;this.t0HalfBuf=null;this.t1HalfBuf=null;this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=z0;this.inputSlotGroups=[];this.inputCores=[];this.inputStreaks=[];this.inputCollars=[];this.inputTagLabels=[];this.inputHitMeshes=[];this.detectorSlotGroups=[];this.detectorPillars=[];this.detectorCaps=[];this.detectorHalos=[];this.detectorGhostBoxes=[];this.detectorGhostEdges=[];this.detectorLabels=[];this.detectorHitMeshes=[];this.raycaster=new yr;this.pointerNdc=new Te;this.hoveredKind=null;this.hoveredIndex=-1;this.lastRenderState=null;this.lastDispPowers=new Float64Array(xi);this.lastTotalDispP=0;this.lastDispWinnerIdx=0;this.lastDispDarkestIdx=0;this.ambientCleanMode=!1;this.destroyed=!1;this.canvas=e,t&&(this.channelX=t.channelX),this.renderer=new Ho({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setClearColor(461588,1),this.renderer.toneMapping=An;let n=this.renderer.capabilities.isWebGL2,s=n||this.renderer.extensions.has("OES_texture_float"),r=this.renderer.extensions.has("OES_texture_float_linear"),a=n||this.renderer.extensions.has("OES_texture_half_float"),o=n||this.renderer.extensions.has("OES_texture_half_float_linear");s&&r?(this.texType=dn,this.texFilter=Lt):a&&o?(this.texType=yn,this.texFilter=Lt):s?(this.texType=dn,this.texFilter=Bt):(this.texType=yn,this.texFilter=Bt),this.scene=new ir,this.scene.background=new nt(461588),this.scene.fog=new nr(461588,.035),this.camera=new Vt(38,16/10,.1,60),this.t0Tex=this.createFieldDataTexture(2,2),this.t1Tex=this.createFieldDataTexture(2,2),this.sharedUniforms={uT0:{value:this.t0Tex},uT1:{value:this.t1Tex},uTexelSize:{value:new Te(1/192,1/128)},uW0:{value:1},uW1:{value:0},uW2:{value:0},uW3:{value:0},uW4:{value:0},uW5:{value:0},uH:{value:H0},uIref:{value:1},uIncoherentMix:{value:0},uWeightGamma:{value:0},uKDiff:{value:t?.kDiff??.0054},uScanZ:{value:.5},uOpticalPhase:{value:0},uPockelsY:{value:.04},uMaskVis:{value:0},uCatchmentPsi:{value:new Te(0,0)}},this.buildFloorGrid(),this.buildDielectricCrystalSlab(),this.buildInputFiberCouplers(),this.buildOutputPhotodiodeArray(),this.buildPrimaryWavefieldSurface(),this.ghostVeilLines=this.buildGhostIncoherentVeil();let l=this.buildPockelsExplodedLayer();this.pockelsGroup=l.group,this.pockelsPlaneMesh=l.plane,this.pockelsBorder=l.border,this.pockelsBeams=l.beams,this.pockelsForceArrows=l.forceArrows,this.weightMaskCallout=l.callout,this.weightMaskStemLine=l.stemLine,this.weightMaskStemPosAttr=l.stemPosAttr,this.weightMaskAnchorDot=l.anchorDot;let c=this.buildPoyntingFluxLayer();this.poyntingGroup=c.group,this.poyntingLines=c.lines,this.poyntingPosAttr=c.posAttr,this.poyntingUvAttr=c.uvAttr,this.poyntingKappaAttr=c.kappaAttr,this.poyntingCatchAttr=c.catchAttr,this.poyntingIntenAttr=c.intenAttr,this.crossSectionGroup=this.buildMetrologyCrossSections(),this.ridgelineGroup=this.buildRidgelineSlices();let h=this.buildLaserScanPlane();this.scanPlaneGroup=h.group,this.scanUpperLine=h.upperLine}createFieldDataTexture(e,t){let n=e*t*4,s=this.texType===yn?new Uint16Array(n):new Float32Array(n),r=new ar(s,e,t,nn,this.texType);return r.minFilter=this.texFilter,r.magFilter=this.texFilter,r.wrapS=Tn,r.wrapT=Tn,r.generateMipmaps=!1,r.needsUpdate=!0,r}channelWorldX(e){return(this.channelX[e]??-.77+1.54*e/7)*(Dt*.5)}syncChannelPositions(){for(let e=0;e<xi;e++){let t=this.channelWorldX(e);this.inputSlotGroups[e]&&(this.inputSlotGroups[e].position.x=t),this.detectorSlotGroups[e]&&(this.detectorSlotGroups[e].position.x=t)}}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.sharedUniforms.uKDiff.value=s.kDiff,s.channelX!==this.channelX&&(this.channelX=s.channelX,this.syncChannelPositions()));let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e;(r!==this.texNx||a!==this.texNz)&&(this.t0Tex.dispose(),this.t1Tex.dispose(),this.texNx=r,this.texNz=a,this.t0Tex=this.createFieldDataTexture(r,a),this.t1Tex=this.createFieldDataTexture(r,a),this.sharedUniforms.uT0.value=this.t0Tex,this.sharedUniforms.uT1.value=this.t1Tex,this.sharedUniforms.uTexelSize.value.set(1/r,1/a),this.texType===yn&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data)),this.texType===yn?((!this.t0HalfBuf||this.t0HalfBuf.length!==o.length)&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data),ku(o,this.t0HalfBuf),ku(l,this.t1HalfBuf)):(this.t0Tex.image.data.set(o),this.t1Tex.image.data.set(l)),this.t0Tex.needsUpdate=!0,this.t1Tex.needsUpdate=!0,this.sharedUniforms.uIref.value=Math.max(t.refs.iRef,1e-6),this.sharedUniforms.uCatchmentPsi.value.set(e.winnerCatchmentPsi[0],e.winnerCatchmentPsi[1]),this.updatePoyntingGeometry(e)}updatePoyntingGeometry(e){let t=Dr(e,zo),n=this.poyntingPosAttr.array,s=this.poyntingUvAttr.array,r=this.poyntingKappaAttr.array,a=this.poyntingCatchAttr.array,o=this.poyntingIntenAttr.array,l=zo*Sc*2,c=0;for(let h=0;h<t.length&&h<zo;h++){let d=t[h],f=d.u.length,p=d.inWinnerCatchment?1:0,g=f-1>Sc?2:1;for(let v=0;v+g<f&&!(c+2>l);v+=g){let m=Math.min(f-1,v+g),u=d.u[v],b=d.v[v],_=d.u[m],x=d.v[m],I=c*3;n[I]=(u-.5)*Dt,n[I+1]=0,n[I+2]=(b-.5)*jt;let R=c*2;s[R]=u,s[R+1]=b,r[c]=d.kappa[v],a[c]=p,o[c]=d.intensity[v],c++;let A=c*3;n[A]=(_-.5)*Dt,n[A+1]=0,n[A+2]=(x-.5)*jt;let P=c*2;s[P]=_,s[P+1]=x,r[c]=d.kappa[m],a[c]=p,o[c]=d.intensity[m],c++}}this.poyntingLines.geometry.setDrawRange(0,c),this.poyntingPosAttr.needsUpdate=!0,this.poyntingUvAttr.needsUpdate=!0,this.poyntingKappaAttr.needsUpdate=!0,this.poyntingCatchAttr.needsUpdate=!0,this.poyntingIntenAttr.needsUpdate=!0}buildFloorGrid(){let e=new tn(24,24,1,1);e.rotateX(-Math.PI*.5);let t=new ft({transparent:!0,depthWrite:!1,uniforms:{uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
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

          float scanWorldZ = mix(${(-jt*.5).toFixed(3)}, ${(jt*.5).toFixed(3)}, uScanZ);
          float scanHalo = exp(-pow((p.y - scanWorldZ) * 2.2, 2.0)) * smoothstep(5.4, 2.6, abs(p.x));

          vec3 col = vec3(0.24, 0.45, 0.72) * (majorLine * 0.24 + minorLine * 0.07);
          col += vec3(0.22, 0.74, 0.97) * scanHalo * 0.12;

          float alpha = (majorLine * 0.28 + minorLine * 0.09 + scanHalo * 0.14) * radialFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),n=new at(e,t);n.position.y=-Cn-.025,this.scene.add(n),this.disposables.push(e,t)}buildDielectricCrystalSlab(){let e=$0(),t=new ft({transparent:!0,depthWrite:!0,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${sn}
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
            (vWorldPos.x / ${Dt.toFixed(4)}) + 0.5,
            (vWorldPos.z / ${jt.toFixed(4)}) + 0.5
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
      `}),n=new at(e,t);n.renderOrder=1,this.scene.add(n);let s=new Oi(e,24),r=new gn({color:6333946,transparent:!0,opacity:.46}),a=new vn(s,r);a.renderOrder=2,this.scene.add(a),this.disposables.push(e,t,s,r)}buildInputFiberCouplers(){let e=new Nt,t=new Ts(.082,.092,.42,12);t.rotateX(Math.PI*.5);let n=new Ct({color:1450552}),s=new Ts(.108,.108,.06,12);s.rotateX(Math.PI*.5);let r=new Cs(.062,12,12),a=new tn(.07,.82);a.rotateX(-Math.PI*.5);let o=-_n*.5;for(let l=0;l<xi;l++){let c=new Nt;c.position.set(this.channelWorldX(l),0,0);let h=new at(t,n);h.position.set(0,-.14,o-.24),c.add(h);let d=new Ct({color:3044790}),f=new at(s,d);f.position.set(0,-.14,o-.04),c.add(f),this.inputCollars.push(f),this.disposables.push(d);let p=new Ct({color:3718648,transparent:!0,opacity:.9}),g=new at(r,p);g.position.set(0,-.055,o+.025),c.add(g),this.inputCores.push(g),this.disposables.push(p);let v=new Ct({color:3718648,transparent:!0,opacity:.35,blending:xn,depthWrite:!1}),m=new at(a,v);m.position.set(0,.018,o-.44),c.add(m),this.inputStreaks.push(m),this.disposables.push(v);let u=W0(128,72,.42,.24,38,!0);u.sprite.position.set(0,-.04,o-.62),Ou(u,l,"off"),c.add(u.sprite),this.inputTagLabels.push(u),this.disposables.push(u.texture,u.sprite.material);let b=new Kt(.64,.56,1.1),_=new Ct({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),x=new at(b,_);x.position.set(0,0,o-.35),x.userData={hoverKind:"input",hoverIndex:l},c.add(x),this.inputHitMeshes.push(x),this.disposables.push(b,_),e.add(c),this.inputSlotGroups.push(c)}this.scene.add(e),this.disposables.push(t,n,s,r,a)}buildOutputPhotodiodeArray(){let e=new Nt,t=_n*.5+.24,n=new Kt(rn*.94,.14,.46),s=new Ct({color:857640}),r=new at(n,s);r.position.set(0,-Cn+.07,t),e.add(r);let a=new Oi(n),o=new gn({color:3718648,transparent:!0,opacity:.3}),l=new vn(a,o);l.position.copy(r.position),e.add(l);let c=new Kt(.46,.06,.34),h=new Ct({color:1715274}),d=new Kt(.32,1,.2);d.translate(0,.5,0);let f=new Kt(.36,.045,.24),p=new Kt(.44,1,.3);p.translate(0,.5,0);let g=new Kt(.42,1,.28);g.translate(0,.5,0);let v=new Oi(g),m=-Cn+.19;for(let b=0;b<xi;b++){let _=new Nt;_.position.set(this.channelWorldX(b),0,0);let x=new at(c,h);x.position.set(0,-Cn+.16,t),_.add(x);let I=new Ct({color:3044790,transparent:!0,opacity:.85}),R=new at(d,I);R.position.set(0,m,t),R.renderOrder=6,_.add(R),this.detectorPillars.push(R),this.disposables.push(I);let A=new Ct({color:14742270,transparent:!0,opacity:.92}),P=new at(f,A);P.position.set(0,m+.08,t),P.renderOrder=7,_.add(P),this.detectorCaps.push(P),this.disposables.push(A);let S=new Ct({color:3718648,transparent:!0,opacity:.15,blending:xn,depthWrite:!1}),y=new at(p,S);y.position.set(0,m,t),y.renderOrder=8,_.add(y),this.detectorHalos.push(y),this.disposables.push(S);let C=new Ct({color:9741240,transparent:!0,opacity:.08,depthWrite:!1}),B=new at(g,C);B.position.set(0,m,t),B.renderOrder=9,_.add(B),this.detectorGhostBoxes.push(B),this.disposables.push(C);let E=new gn({color:13358561,transparent:!0,opacity:.52,depthWrite:!1}),D=new vn(v,E);D.position.set(0,m,t),D.renderOrder=10,_.add(D),this.detectorGhostEdges.push(D),this.disposables.push(E);let G=bc(240,96,.62,.25,22,Ut);G.mesh.position.set(0,-Cn+.1,t+.46),G.mesh.rotation.x=-Math.PI*.34,Bu(G,String(b),"normal"),_.add(G.mesh),this.detectorLabels.push(G),this.disposables.push(G.mesh.geometry,G.texture,G.mesh.material);let U=new Kt(.66,1.8,1.15),$=new Ct({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),F=new at(U,$);F.position.set(0,m+.65,t+.2),F.userData={hoverKind:"output",hoverIndex:b},_.add(F),this.detectorHitMeshes.push(F),this.disposables.push(U,$),e.add(_),this.detectorSlotGroups.push(_)}let u=rn*.5+.34;this.winnerCallout=bc(560,148,2.55,.67,24,cn),this.winnerCallout.mesh.position.set(u,.78,2.15),this.winnerCallout.mesh.rotation.y=-Math.PI*.5,this.winnerCallout.mesh.visible=!1,e.add(this.winnerCallout.mesh),this.disposables.push(this.winnerCallout.mesh.geometry,this.winnerCallout.texture,this.winnerCallout.mesh.material),this.scene.add(e),this.disposables.push(n,s,a,o,c,h,d,f,p,g,v)}buildPrimaryWavefieldSurface(){let e=new tn(Dt,jt,192,128);e.rotateX(-Math.PI*.5);let t=new ft({transparent:!0,depthWrite:!0,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uKDiff:this.sharedUniforms.uKDiff,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase,uCatchmentPsi:this.sharedUniforms.uCatchmentPsi},vertexShader:`
        ${sn}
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
            clamp((position.x / ${Dt.toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${jt.toFixed(4)}) + 0.5, 0.0, 1.0)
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
            -hx / (2.0 * epsX * ${Dt.toFixed(4)}),
            1.0,
            -hz / (2.0 * epsZ * ${jt.toFixed(4)})
          ));

          vec4 wp = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * nObj);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${sn}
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
      `}),n=new at(e,t);n.renderOrder=3,this.scene.add(n),this.disposables.push(e,t)}buildGhostIncoherentVeil(){let a=new Float32Array(35328),o=new Float32Array(5888*2*2),l=0,c=0;for(let p=0;p<32;p++){let g=p/31,v=(g-.5)*jt;for(let m=0;m<96;m++){let u=m/96,b=(m+1)/96;a[l++]=(u-.5)*Dt,a[l++]=0,a[l++]=v,o[c++]=u,o[c++]=g,a[l++]=(b-.5)*Dt,a[l++]=0,a[l++]=v,o[c++]=b,o[c++]=g}}for(let p=0;p<44;p++){let g=p/43,v=(g-.5)*Dt;for(let m=0;m<64;m++){let u=m/64,b=(m+1)/64;a[l++]=v,a[l++]=0,a[l++]=(u-.5)*jt,o[c++]=g,o[c++]=u,a[l++]=v,a[l++]=0,a[l++]=(b-.5)*jt,o[c++]=g,o[c++]=b}}let h=new dt;h.setAttribute("position",new st(a,3)),h.setAttribute("aFieldUv",new st(o,2));let d=new ft({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${sn}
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
      `}),f=new vn(h,d);return f.renderOrder=6,this.scene.add(f),this.disposables.push(h,d),f}buildPockelsExplodedLayer(){let e=new Nt,t=new tn(rn*.96,_n*.96,1,1);t.rotateX(-Math.PI*.5);let n=new ft({transparent:!0,depthWrite:!1,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uMaskVis:this.sharedUniforms.uMaskVis,uWeightGamma:this.sharedUniforms.uWeightGamma,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec2 vFieldUv;
        void main() {
          vFieldUv = vec2(
            clamp((position.x / ${(rn*.96).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(_n*.96).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        ${sn}
        uniform float uW2;
        uniform float uMaskVis;
        uniform float uWeightGamma;
        uniform float uScanZ;
        varying vec2 vFieldUv;

        void main() {
          if (uMaskVis < 0.01) discard;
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

          // Opacity scales cleanly: prominent on Stage 2 cutaway, translucent projection veil on all compiled stages
          float gammaVis = 0.14 + 0.86 * uWeightGamma;
          float alpha = (0.18 + 0.52 * mag + gridLine * 0.14 + scanBand * 0.24) * uMaskVis * gammaVis;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
        }
      `}),s=new at(t,n);s.renderOrder=7,e.add(s);let r=rn*.48,a=_n*.48,o=new dt().setFromPoints([new k(-r,.005,-a),new k(r,.005,-a),new k(r,.005,a),new k(-r,.005,a)]),l=new gn({color:3462041,transparent:!0,opacity:0}),c=new Ss(o,l);c.renderOrder=8,e.add(c);let h=6,d=8,f=h*d,p=new Float32Array(f*2*3),g=new Float32Array(f*2*2),v=new Float32Array(f*2),m=0,u=0,b=0;for(let Xe=0;Xe<d;Xe++){let L=(Xe+.5)/d,je=(L-.5)*(_n*.88);for(let ie=0;ie<h;ie++){let Z=(ie+.5)/h,ne=(Z-.5)*(rn*.86);p[m++]=ne,p[m++]=1,p[m++]=je,g[u++]=Z,g[u++]=L,v[b++]=1,p[m++]=ne,p[m++]=0,p[m++]=je,g[u++]=Z,g[u++]=L,v[b++]=0}}let _=new dt;_.setAttribute("position",new st(p,3)),_.setAttribute("aFieldUv",new st(g,2)),_.setAttribute("aEnd",new st(v,1));let x=new ft({transparent:!0,depthWrite:!1,blending:xn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uMaskVis:this.sharedUniforms.uMaskVis,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase},vertexShader:`
        ${sn}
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
        uniform float uMaskVis;
        uniform float uWeightGamma;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          float beamVis = max(uW2, uMaskVis * 0.45);
          if (beamVis < 0.02 || uWeightGamma < 0.02) discard;
          float pulse = 0.52 + 0.48 * sin(vEnd * 14.0 + uOpticalPhase * 2.4);
          float scanBoost = 1.0 + 1.25 * exp(-pow((vFieldZ - uScanZ) * 14.0, 2.0));
          vec3 col = vDeltaN >= 0.0 ? vec3(0.20, 0.85, 0.62) : vec3(0.98, 0.44, 0.52);
          float mag = 0.25 + 0.75 * abs(vDeltaN);
          float alpha = beamVis * uWeightGamma * mag * pulse * 0.40 * scanBoost;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.80));
        }
      `}),I=new vn(_,x);I.renderOrder=6,e.add(I);let R=8,A=10,P=R*A,S=new Float32Array(P*6*3),y=new Float32Array(P*6*2),C=new Float32Array(P*6*2),B=[[0,0,1,0],[1,0,.68,.24],[1,0,.68,-.24]],E=0,D=0,G=0;for(let Xe=0;Xe<A;Xe++){let L=(Xe+.5)/A,je=(L-.5)*(jt*.88);for(let ie=0;ie<R;ie++){let Z=(ie+.5)/R,ne=(Z-.5)*(Dt*.86);for(let[ye,se,w,M]of B)S[E++]=ne,S[E++]=0,S[E++]=je,y[D++]=Z,y[D++]=L,C[G++]=ye,C[G++]=se,S[E++]=ne,S[E++]=0,S[E++]=je,y[D++]=Z,y[D++]=L,C[G++]=w,C[G++]=M}}let U=new dt;U.setAttribute("position",new st(S,3)),U.setAttribute("aFieldUv",new st(y,2)),U.setAttribute("aLocal",new st(C,2));let $=new ft({transparent:!0,depthWrite:!1,blending:xn,uniforms:{uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY},vertexShader:`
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
      `}),F=new vn(U,$);F.renderOrder=8,e.add(F);let O=rn*.5+.34,le=2.75,pe=new dt().setFromPoints([new k(O+.02,-Cn,-_n*.5),new k(O+.02,-Cn,_n*.5),new k(O+.02,-Cn+le,_n*.5),new k(O+.02,-Cn+le,-_n*.5)]),fe=new gn({color:6583435,transparent:!0,opacity:.18,depthTest:!0}),Ce=new Ss(pe,fe);Ce.renderOrder=1,this.scene.add(Ce);let Y=bc(920,204,4.45,.99,24,cn);Y.mesh.position.set(O,2.02,-.55),Y.mesh.rotation.y=-Math.PI*.5,Y.mesh.visible=!1,Hu(Y,"image",!1),this.scene.add(Y.mesh);let ae=new Float32Array(6),oe=new dt,he=new st(ae,3);oe.setAttribute("position",he);let Ee=new gn({color:3462041,transparent:!0,opacity:.72,depthTest:!0}),Be=new wn(oe,Ee);Be.renderOrder=23,Be.visible=!1,this.scene.add(Be);let xe=new Cs(.058,12,12),ke=new Ct({color:3462041,transparent:!0,opacity:.9,depthTest:!0}),Pe=new at(xe,ke);return Pe.renderOrder=23,Pe.visible=!1,this.scene.add(Pe),this.scene.add(e),this.disposables.push(t,n,o,l,_,x,U,$,pe,fe,Y.mesh.geometry,Y.texture,Y.mesh.material,oe,Ee,xe,ke),{group:e,plane:s,border:c,beams:I,forceArrows:F,callout:Y,stemLine:Be,stemPosAttr:he,anchorDot:Pe}}buildPoyntingFluxLayer(){let e=new Nt,t=zo*Sc*2,n=new st(new Float32Array(t*3),3),s=new st(new Float32Array(t*2),2),r=new st(new Float32Array(t),1),a=new st(new Float32Array(t),1),o=new st(new Float32Array(t),1);n.setUsage(Vi),s.setUsage(Vi),r.setUsage(Vi),a.setUsage(Vi),o.setUsage(Vi);let l=new dt;l.setAttribute("position",n),l.setAttribute("aFieldUv",s),l.setAttribute("aKappa",r),l.setAttribute("aCatchment",a),l.setAttribute("aInten",o),l.setDrawRange(0,0);let c=new ft({transparent:!0,depthWrite:!1,blending:xn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${sn}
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
      `}),h=new vn(l,c);return h.renderOrder=9,h.frustumCulled=!1,e.add(h),this.scene.add(e),this.disposables.push(l,c),{group:e,lines:h,posAttr:n,uvAttr:s,kappaAttr:r,catchAttr:a,intenAttr:o}}buildMetrologyCrossSections(){let e=new Nt,t=[{zNorm:.015,color:new nt(16478597)},{zNorm:.5,color:new nt(3462041)},{zNorm:.985,color:new nt(3718648)}],n=160,s=Dt;for(let r of t){let a=(r.zNorm-.5)*jt,o=new tn(s,1,n,1);o.translate(0,.5,a);let l=new ft({transparent:!0,depthWrite:!1,side:Ut,blending:xn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${sn}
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
        `}),c=new at(o,l);c.renderOrder=8,e.add(c);let h=new Float32Array((n+1)*3);for(let g=0;g<=n;g++)h[g*3]=(g/n-.5)*s,h[g*3+1]=0,h[g*3+2]=a;let d=new dt;d.setAttribute("position",new st(h,3));let f=new ft({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${sn}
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
        `}),p=new wn(d,f);p.renderOrder=10,e.add(p),this.disposables.push(o,l,d,f)}return this.scene.add(e),e}buildRidgelineSlices(){let e=new Nt,t=64,n=128,s=Dt,r=jt,a=(n+1)*2,o=new Float32Array(t*a*3),l=new Float32Array(t*a*2),c=new Float32Array(t*a),h=[];for(let R=0;R<t;R++){let A=R/(t-1),P=(A-.5)*r,S=R*a;for(let y=0;y<=n;y++){let C=y/n,B=(C-.5)*s,E=S+y*2;o[E*3]=B,o[E*3+1]=0,o[E*3+2]=P,l[E*2]=C,l[E*2+1]=A,c[E]=0;let D=E+1;if(o[D*3]=B,o[D*3+1]=1,o[D*3+2]=P,l[D*2]=C,l[D*2+1]=A,c[D]=1,y<n){let G=S+(y+1)*2,U=G+1;h.push(E,G,U,E,U,D)}}}let d=new dt;d.setAttribute("position",new st(o,3)),d.setAttribute("aFieldUv",new st(l,2)),d.setAttribute("aTop",new st(c,1)),d.setIndex(h);let f=new ft({transparent:!0,depthWrite:!0,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${sn}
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
      `}),p=new at(d,f);p.renderOrder=4,e.add(p);let g=t*n*2,v=new Float32Array(g*3),m=new Float32Array(g*2),u=0,b=0;for(let R=0;R<t;R++){let A=R/(t-1),P=(A-.5)*r;for(let S=0;S<n;S++){let y=S/n,C=(S+1)/n;v[u++]=(y-.5)*s,v[u++]=0,v[u++]=P,m[b++]=y,m[b++]=A,v[u++]=(C-.5)*s,v[u++]=0,v[u++]=P,m[b++]=C,m[b++]=A}}let _=new dt;_.setAttribute("position",new st(v,3)),_.setAttribute("aFieldUv",new st(m,2));let x=new ft({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${sn}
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
      `}),I=new vn(_,x);return I.renderOrder=5,e.add(I),this.scene.add(e),this.disposables.push(d,f,_,x),e}buildLaserScanPlane(){let e=new Nt,t=rn*1.01,n=1.24,s=new tn(t,n,1,1);s.translate(0,n*.5-.12,0);let r=new ft({transparent:!0,depthWrite:!1,side:Ut,blending:xn,uniforms:{uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2},vertexShader:`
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
      `}),a=new at(s,r);a.renderOrder=10,e.add(a);let o=192,l=new tn(Dt,1,o,1);l.translate(0,.5,0);let c=new ft({transparent:!0,depthWrite:!1,side:Ut,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${sn}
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
          float u = clamp((position.x / ${Dt.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),h=new at(l,c);h.renderOrder=11,e.add(h);let d=new Float32Array((o+1)*3);for(let I=0;I<=o;I++)d[I*3]=(I/o-.5)*Dt,d[I*3+1]=0,d[I*3+2]=0;let f=new dt;f.setAttribute("position",new st(d,3));let p=new ft({transparent:!0,depthWrite:!1,blending:xn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${sn}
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
          float u = clamp((position.x / ${Dt.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),g=new wn(f,p);g.renderOrder=12,e.add(g);let v=new dt;v.setAttribute("position",new st(new Float32Array(d),3));let m=new ft({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${sn}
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
          float u = clamp((position.x / ${Dt.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),u=new wn(v,m);u.renderOrder=12,e.add(u);let b=new dt().setFromPoints([new k(-rn*.48,0,0),new k(rn*.48,0,0)]),_=new gn({color:7268279,transparent:!0,opacity:0}),x=new wn(b,_);return x.renderOrder=12,e.add(x),this.scene.add(e),this.disposables.push(s,r,l,c,f,p,v,m,b,_),{group:e,upperLine:x}}resize(e,t,n){if(this.destroyed)return;let s=e,r=t;if(s===void 0||r===void 0){let h=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=h.width||this.canvas.width||1280,r=h.height||this.canvas.height||720}let a=Math.max(1,Math.round(s)),o=Math.max(1,Math.round(r)),l=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2);this.renderer.setPixelRatio(l),this.renderer.setSize(a,o,!1),this.camera.aspect=a/o,this.camera.updateProjectionMatrix()}render(e,t){if(this.destroyed)return;this.lastRenderState=e;let[n,s,r,a,o,l]=G0(e.stageProgress),c=ct(e.scanZ,0,1),h=ct(e.weightGamma,0,1),d=ct(e.incoherentCompare,0,1);this.sharedUniforms.uW0.value=n,this.sharedUniforms.uW1.value=s,this.sharedUniforms.uW2.value=r,this.sharedUniforms.uW3.value=a,this.sharedUniforms.uW4.value=o,this.sharedUniforms.uW5.value=l,this.sharedUniforms.uScanZ.value=c,this.sharedUniforms.uOpticalPhase.value=e.opticalPhase,this.sharedUniforms.uWeightGamma.value=h,this.sharedUniforms.uIncoherentMix.value=d,this.ghostVeilLines.visible=a>.01||s>.05||d>.02;let f=h>=.5,p=Math.max(r,h*.36),g=r>.01?1.36+(k0-1.36)*r:1.36;this.sharedUniforms.uPockelsY.value=g,this.sharedUniforms.uMaskVis.value=p,this.pockelsGroup.visible=p>.01,this.pockelsPlaneMesh.position.y=g,this.pockelsBorder.position.y=g;let v=this.pockelsBorder.material;v.opacity=ct(r*(.3+.52*h)+(1-r)*h*.38,0,.85),v.color.setHex(h>.25?3462041:6333946),this.pockelsBeams.visible=p>.02&&h>.02,this.pockelsForceArrows.visible=r>.015&&h>.02;let m=this.currentMeta,u=rn*.5+.34;if(m&&!this.ambientCleanMode){let O=m.modality.kind;if(Hu(this.weightMaskCallout,O,f),this.weightMaskCallout.mesh.visible=!0,f){let pe=rn*.48,fe=this.weightMaskStemPosAttr.array;fe[0]=pe,fe[1]=g,fe[2]=-.55,fe[3]=u-.02,fe[4]=1.54,fe[5]=-.55,this.weightMaskStemPosAttr.needsUpdate=!0,this.weightMaskStemLine.visible=!0,this.weightMaskAnchorDot.position.set(pe,g,-.55),this.weightMaskAnchorDot.visible=!0}else this.weightMaskStemLine.visible=!1,this.weightMaskAnchorDot.visible=!1}else this.weightMaskCallout.mesh.visible=!1,this.weightMaskStemLine.visible=!1,this.weightMaskAnchorDot.visible=!1;this.poyntingGroup.visible=n>.01||o>.01||l>.01,this.crossSectionGroup.visible=o>.01,this.ridgelineGroup.visible=l>.01;let b=(c-.5)*jt;this.scanPlaneGroup.position.z=b,this.scanUpperLine.position.y=g+.02,this.scanUpperLine.material.opacity=r*(.35+.57*h);let _=this.currentInputVector;for(let O=0;O<xi;O++){let le=ct(e.slitAlpha[O]??0,0,1),pe=_[O]??0,fe=le*Math.min(1.5,Math.abs(pe)),Ce=pe>=0,Y=le<.02?1976635:Ce?3718648:16486972,ae=Ce?3718648:16478597,oe=le<.02?1978445:Ce?3044790:11817737,he=.52+fe*.92;this.inputCores[O].scale.setScalar(he);let Ee=this.inputCores[O].material;Ee.color.setHex(Y),Ee.opacity=le<.02?.22:ct(.4+fe*.6,.25,1),this.inputCollars[O].material.color.setHex(oe);let xe=this.inputStreaks[O].material;xe.color.setHex(ae),xe.opacity=le<.02?0:ct((.12+fe*.44)*(.72+.28*(n+s)),0,.72),this.inputTagLabels[O]&&(this.inputTagLabels[O].sprite.visible=!this.ambientCleanMode,this.ambientCleanMode||Ou(this.inputTagLabels[O],O,le<.02?"off":Ce?"pos":"neg"))}let x=this.currentComposed,I=this.currentMeta,R=Math.max(I?.refs.pRef??1,1e-9),A=.34+o*.36+l*1.18,P=-Cn+.19,S=0,y=0,C=-1,B=0,E=1/0,D=this.lastDispPowers;for(let O=0;O<xi;O++){let le=x?x.coherentPowers[O]:0,pe=x?x.incoherentPowers[O]:0,fe=le*(1-d)+pe*d;D[O]=fe,S+=fe,fe>C&&(C=fe,y=O),fe<E&&(E=fe,B=O)}this.lastTotalDispP=S,this.lastDispWinnerIdx=y,this.lastDispDarkestIdx=B;let G=S>1e-9?C/S:0;for(let O=0;O<xi;O++){let le=x?x.incoherentPowers[O]:0,pe=D[O],fe=ct(pe/R,0,2.2),Ce=ct(le/R,0,2.2),Y=C>1e-9?ct(pe/C,0,1):0,ae=x!==null&&O===y&&pe>1e-6,oe=x!==null&&S>1e-6&&(O===B||Y<.06),he=this.hoveredKind==="output"&&this.hoveredIndex===O,Ee=Math.max(.035,fe*A),Be=Math.max(.035,Ce*A);this.detectorPillars[O].scale.set(1,Ee,1),this.detectorCaps[O].position.y=P+Ee+.022,this.detectorHalos[O].scale.set(1,Ee,1);let xe=this.detectorPillars[O].material;ae?(xe.color.setHex(3718648),xe.opacity=.96):oe?(xe.color.setHex(1450035),xe.opacity=he?.55:.3):(xe.color.setHex(2845872),xe.opacity=ct(.32+Y*.52+(he?.16:0),.3,.9));let ke=this.detectorCaps[O].material;ke.color.setHex(he?16317180:ae?14742270:oe?3359061:8246268),ke.opacity=he?1:ae?.98:oe?.38:ct(.42+Y*.45,.4,.9);let Pe=this.detectorHalos[O].material;Pe.color.setHex(he?14742270:3718648),Pe.opacity=he?.32:ae?.24+l*.24:.02+Y*.06;let Xe=le>1e-6;this.detectorGhostBoxes[O].visible=Xe,this.detectorGhostEdges[O].visible=Xe,this.detectorGhostBoxes[O].scale.set(1,Be,1),this.detectorGhostEdges[O].scale.set(1,Be,1);let L=this.detectorGhostBoxes[O].material,je=this.detectorGhostEdges[O].material,ie=.32+a*.35+o*.28+l*.68;if(L.opacity=.06*ie,je.opacity=ct(.42*ie,.14,.65),je.color.setHex(13358561),this.detectorLabels[O]&&(this.detectorLabels[O].mesh.visible=!this.ambientCleanMode,!this.ambientCleanMode)){let Z=I?.outputLabels[O]??String(O),ne=ae?"brightest":oe?"darkest":"normal";Bu(this.detectorLabels[O],X0(Z),ne,he)}}if(x&&I&&S>1e-6&&!this.ambientCleanMode){let O=I.outputLabels[y]??String(y),le=e.weightGamma<.5?"blank":d<.5&&G>=.35?"locked":"flat";q0(this.winnerCallout,O,G*100,le),this.winnerCallout.mesh.visible=!0}else this.winnerCallout.mesh.visible=!1;let U=t??V0(e.stageProgress,e.orbitYawOffset??0,e.orbitPitchOffset??0),$=ct(1.42/Math.max(.82,this.camera.aspect),1,1.24),F=U.fov*$;Math.abs(this.camera.fov-F)>.02&&(this.camera.fov=F,this.camera.updateProjectionMatrix()),this.camera.position.set(U.eye[0],U.eye[1],U.eye[2]),this.camera.lookAt(U.target[0],U.target[1],U.target[2]),this.renderer.render(this.scene,this.camera)}setHoveredTarget(e,t){this.hoveredKind=e,this.hoveredIndex=t}setAmbientCleanMode(e){this.ambientCleanMode=e}pickHoverTarget(e,t){if(this.destroyed||!this.currentMeta)return null;let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);let s=[...this.detectorHitMeshes,...this.inputHitMeshes],r=this.raycaster.intersectObjects(s,!1);if(r.length===0)return null;let a=r[0].object.userData,o=a.hoverIndex??-1;if(o<0||o>=xi)return null;let l=this.currentMeta,c=this.lastRenderState,h=(c?.weightGamma??0)>=.5,d=(c?.incoherentCompare??0)>=.5;if(a.hoverKind==="output"){let m=l.outputLabels[o]??String(o),u=this.lastDispPowers[o]??0,b=this.lastTotalDispP>1e-9?u/this.lastTotalDispP*100:0,_=b>=99.95?"99.9%":b<.1&&b>0?"<0.1%":`${b.toFixed(1)}%`,x=this.lastTotalDispP>1e-6&&o===this.lastDispWinnerIdx,I=this.lastTotalDispP>1e-6&&(o===this.lastDispDarkestIdx||b<1);return x&&h&&!d&&b>=35?{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:"MOST LIGHT \xB7 PREDICTION",metric:`${_} of output light hitting this sensor`,description:"Constructive wave interference concentrates the most light here \u2014 the brightest sensor becomes the model prediction.",tone:"brightest"}:x?{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:h?"PEAK LIGHT (FLAT)":"HIGHEST RAW LIGHT (\u03B3=0)",metric:`${_} of output light hitting this sensor`,description:h?"Highest light share right now, but without full coherent multi-slit interference it does not lock sharply.":"Plain unprogrammed LiNbO\u2083 (\u03B3=0) has no AI weight mask yet \u2014 light spreads broadly across sensors.",tone:"brightest"}:I?{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:"LEAST LIGHT \xB7 CANCELLED",metric:`${_} of output light hitting this sensor`,description:"Out-of-phase waves cancel destructively here so almost no light reaches this photodiode.",tone:"darkest"}:{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:"LOW LIGHT",metric:`${_} of output light hitting this sensor`,description:"Partial wave intensity hitting this detector \u2014 dimmer than the winning prediction sensor.",tone:"normal"}}let f=c?.slitAlpha[o]??0,p=this.currentInputVector[o]??0,g=p>=0,v=l.inputLabels[o]??`Slit S${o+1}`;return f<.02?{kind:"input",index:o,title:`Input Slit S${o+1} (${v})`,badge:"SLIT OFF",metric:`Encoded value ${p>=0?"+":""}${p.toFixed(2)}`,description:`Currently muted. Press key ${o+1} or click S${o+1} in the console to fire this slit.`,tone:"off"}:{kind:"input",index:o,title:`Input Slit S${o+1} (${v})`,badge:g?"POSITIVE PHASE (+)":"NEGATIVE PHASE (\u2212, \u03C0 SHIFT)",metric:`Amplitude ${p>=0?"+":""}${p.toFixed(2)} \xB7 ${(f*100).toFixed(0)}% open`,description:g?"Coherent 1550 nm input wave injected at 0 rad phase into the LiNbO\u2083 crystal.":"Coherent 1550 nm input wave injected with a \u03C0-radian phase flip for optical subtraction.",tone:g?"pos":"neg"}}destroy(){if(!this.destroyed){this.destroyed=!0,this.t0Tex.dispose(),this.t1Tex.dispose();for(let e of this.disposables)e.dispose();this.disposables.length=0,this.renderer.dispose()}}dispose(){this.destroy()}};var Y0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77];function wt(i,e,t,n,s,r,a,o,l,c){return{x:n+(i-.5)*r+(e-.5)*o,y:s+(i-.5)*a+(e-.5)*l-t*c}}var Wo=class{constructor(e,t){this.kind="canvas2d";this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=Y0;this.cachedPolylines=[];this.width=760;this.height=460;this.dpr=1;let n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.canvas=e,this.ctx=n,t&&(this.channelX=t.channelX)}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.channelX=s.channelX),this.cachedPolylines=Dr(e,20)}resize(e,t,n){let s=e,r=t;if(s===void 0||r===void 0){let o=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=o.width||this.canvas.width||760,r=o.height||this.canvas.height||460}this.dpr=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2),this.width=Math.max(240,Math.round(s)),this.height=Math.max(180,Math.round(r)),this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr)}sampleField(e,t,n,s){let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e,c=Math.min(r-1,Math.max(0,Math.round(n*(r-1)))),d=Math.min(a-1,Math.max(0,Math.round(s*(a-1))))*r+c<<2,f=o[d],p=o[d+1],g=f*f+p*p,v=Math.max(0,o[d+2]),m=Math.max(0,o[d+3]),u=g-v,b=1e-4*t,_=u>0?ct(u/Math.max(m*m-v,b),0,1):0,x=u<0?ct(-u/Math.max(v,b),0,1):0;return{cohNorm:ct(g/t,0,2.2),incNorm:ct(v/t,0,2.2),interfNorm:_-x,dnScaled:l[d+3]}}render(e,t){let n=this.ctx,s=this.currentComposed,r=this.currentMeta,a=ct(Math.round(e.stageProgress),0,5),o=ct(e.scanZ,0,1),l=ct(e.weightGamma,0,1),c=ct(e.incoherentCompare,0,1),h=Math.max(r?.refs.iRef??1,1e-6),d=Math.max(r?.refs.pRef??1,1e-9),f=760,p=460;n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.fillStyle="#070b14",n.fillRect(0,0,this.width,this.height);let g=Math.min(this.width/f,this.height/p),v=(this.width-f*g)*.5,m=(this.height-p*g)*.5;n.translate(v,m),n.scale(g,g),n.strokeStyle="rgba(148, 184, 224, 0.045)",n.lineWidth=1,n.beginPath();for(let U=32;U<f;U+=32)n.moveTo(U,0),n.lineTo(U,p);for(let U=32;U<p;U+=32)n.moveTo(0,U),n.lineTo(f,U);n.stroke();let u=380,b=a===2?302:258,_=310,x=-78,I=290,R=122,A=a===2?68:92,P=wt(0,0,0,u,b,_,x,I,R,1),S=wt(1,0,0,u,b,_,x,I,R,1),y=wt(1,1,0,u,b,_,x,I,R,1),C=wt(0,1,0,u,b,_,x,I,R,1),B=26;n.fillStyle="rgba(12, 22, 42, 0.92)",n.beginPath(),n.moveTo(P.x,P.y),n.lineTo(C.x,C.y),n.lineTo(C.x,C.y+B),n.lineTo(P.x,P.y+B),n.closePath(),n.fill(),n.fillStyle="rgba(9, 16, 32, 0.95)",n.beginPath(),n.moveTo(C.x,C.y),n.lineTo(y.x,y.y),n.lineTo(y.x,y.y+B),n.lineTo(C.x,C.y+B),n.closePath(),n.fill(),n.fillStyle="rgba(13, 24, 46, 0.86)",n.beginPath(),n.moveTo(P.x,P.y),n.lineTo(S.x,S.y),n.lineTo(y.x,y.y),n.lineTo(C.x,C.y),n.closePath(),n.fill();for(let U=0;U<8;U++){let $=ct(e.slitAlpha[U]??0,0,1),F=this.currentInputVector[U]??0,O=((this.channelX[U]??0)+1)*.5,le=wt(O,-.02,0,u,b,_,x,I,R,1),pe=F>=0,fe=2.6+$*Math.min(1.3,Math.abs(F))*3.4;n.beginPath(),n.arc(le.x,le.y,fe,0,Math.PI*2),$<.02?n.fillStyle="rgba(51, 65, 85, 0.45)":n.fillStyle=pe?`rgba(56, 189, 248, ${(.45+.55*$).toFixed(2)})`:`rgba(251, 146, 60, ${(.45+.55*$).toFixed(2)})`,n.fill()}if(!s){n.restore();return}let E=46,D=64;for(let U=0;U<E;U++){let $=U/(E-1),F=wt(0,$,0,u,b,_,x,I,R,A),O=wt(1,$,0,u,b,_,x,I,R,A);n.beginPath();for(let fe=0;fe<D;fe++){let Ce=fe/(D-1),Y=this.sampleField(s,h,Ce,$),ae=Y.cohNorm*(1-c)+Y.incNorm*c,oe=wt(Ce,$,ae,u,b,_,x,I,R,A);fe===0?n.moveTo(oe.x,oe.y):n.lineTo(oe.x,oe.y)}if(n.lineTo(O.x,O.y),n.lineTo(F.x,F.y),n.closePath(),n.fillStyle="rgba(8, 14, 27, 0.84)",n.fill(),(a===3||c>.05)&&U%3===0){n.save(),n.setLineDash([3,3]),n.beginPath();for(let fe=0;fe<D;fe++){let Ce=fe/(D-1),Y=this.sampleField(s,h,Ce,$),ae=wt(Ce,$,Y.incNorm,u,b,_,x,I,R,A);fe===0?n.moveTo(ae.x,ae.y):n.lineTo(ae.x,ae.y)}n.strokeStyle="rgba(203, 213, 225, 0.34)",n.lineWidth=.9,n.stroke(),n.restore()}let le=(a===1||a===3||a===5)&&c<.85,pe=U===0||U===E-1;for(let fe=0;fe<D-1;fe++){let Ce=fe/(D-1),Y=(fe+1)/(D-1),ae=this.sampleField(s,h,Ce,$),oe=this.sampleField(s,h,Y,$),he=ae.cohNorm*(1-c)+ae.incNorm*c,Ee=oe.cohNorm*(1-c)+oe.incNorm*c,Be=wt(Ce,$,he,u,b,_,x,I,R,A),xe=wt(Y,$,Ee,u,b,_,x,I,R,A),ke=(ae.interfNorm+oe.interfNorm)*.5*(1-c),Pe;pe?Pe="#e0f2fe":le&&ke>.12?Pe=`rgba(56, 205, 252, ${(.42+.55*ke).toFixed(2)})`:le&&ke<-.12?Pe=`rgba(248, 104, 134, ${(.38+.5*-ke).toFixed(2)})`:Pe=`rgba(74, 147, 212, ${(.28+.62*$).toFixed(2)})`,n.beginPath(),n.moveTo(Be.x,Be.y),n.lineTo(xe.x,xe.y),n.strokeStyle=Pe,n.lineWidth=pe?1.8:1.1,n.stroke()}}if(a===0||a===4){let U=a===4?.85:.36;for(let $ of this.cachedPolylines){n.beginPath();let F=Math.max(1,Math.floor($.u.length/40)),O=!1,le=0,pe=0;for(let Ce=0;Ce<$.u.length;Ce+=F){let Y=$.u[Ce],ae=$.v[Ce],oe=ct($.intensity[Ce]/h,0,2.2),he=wt(Y,ae,oe,u,b,_,x,I,R,A);O?n.lineTo(he.x,he.y-2):(n.moveTo(he.x,he.y-2),O=!0),le+=$.kappa[Ce],pe++}let fe=pe>0?le/pe:0;$.inWinnerCatchment&&a===4?(n.strokeStyle=`rgba(224, 248, 255, ${U.toFixed(2)})`,n.lineWidth=1.6):fe>=0?(n.strokeStyle=`rgba(103, 232, 249, ${(U*.78).toFixed(2)})`,n.lineWidth=1.05):(n.strokeStyle=`rgba(59, 130, 246, ${(U*.72).toFixed(2)})`,n.lineWidth=1),n.stroke()}}if(a===2){if(l>.02){n.save(),n.strokeStyle=`rgba(52, 211, 153, ${(.36*l).toFixed(2)})`,n.setLineDash([3,4]),n.lineWidth=1;for(let pe=.14;pe<=.88;pe+=.24)for(let fe=.14;fe<=.88;fe+=.24){let Ce=wt(pe,fe,0,u,148,_,x,I,R,1),Y=wt(pe,fe,0,u,b,_,x,I,R,1);n.beginPath(),n.moveTo(Ce.x,Ce.y),n.lineTo(Y.x,Y.y),n.stroke()}n.restore()}let $=wt(0,0,0,u,148,_,x,I,R,1),F=wt(1,0,0,u,148,_,x,I,R,1),O=wt(1,1,0,u,148,_,x,I,R,1),le=wt(0,1,0,u,148,_,x,I,R,1);n.fillStyle=`rgba(12, 34, 30, ${(.22+.52*l).toFixed(2)})`,n.strokeStyle=l>.25?`rgba(52, 211, 153, ${(.3+.45*l).toFixed(2)})`:"rgba(96, 165, 250, 0.42)",n.lineWidth=1.4,n.beginPath(),n.moveTo($.x,$.y),n.lineTo(F.x,F.y),n.lineTo(O.x,O.y),n.lineTo(le.x,le.y),n.closePath(),n.fill(),n.stroke()}{let U=new Array(D),$=new Array(D);for(let F=0;F<D;F++){let O=F/(D-1),le=this.sampleField(s,h,O,o);U[F]=wt(O,o,le.cohNorm,u,b,_,x,I,R,A),$[F]=wt(O,o,le.incNorm,u,b,_,x,I,R,A)}for(let F=0;F<D-1;F++){let O=U[F].y+U[F+1].y<$[F].y+$[F+1].y;n.beginPath(),n.moveTo(U[F].x,U[F].y),n.lineTo(U[F+1].x,U[F+1].y),n.lineTo($[F+1].x,$[F+1].y),n.lineTo($[F].x,$[F].y),n.closePath(),n.fillStyle=O?"rgba(56, 189, 248, 0.28)":"rgba(251, 113, 133, 0.30)",n.fill()}n.save(),n.setLineDash([4,4]),n.beginPath();for(let F=0;F<D;F++)F===0?n.moveTo($[F].x,$[F].y):n.lineTo($[F].x,$[F].y);n.strokeStyle="rgba(226, 232, 240, 0.78)",n.lineWidth=1.4,n.stroke(),n.restore(),n.beginPath();for(let F=0;F<D;F++)F===0?n.moveTo(U[F].x,U[F].y):n.lineTo(U[F].x,U[F].y);n.strokeStyle="#bae6fd",n.lineWidth=2.1,n.stroke()}let G=a===5?92:a===4?52:34;for(let U=0;U<8;U++){let $=((this.channelX[U]??0)+1)*.5,F=wt($,1.05,0,u,b,_,x,I,R,1),O=s.coherentPowers[U],le=s.incoherentPowers[U],pe=O*(1-c)+le*c,fe=Math.max(3,ct(pe/d,0,2.2)*G),Ce=Math.max(3,ct(le/d,0,2.2)*G),Y=U===s.winnerIndex&&O>1e-6,ae=U===s.cancelledIndex&&le>1e-6&&O<.65*le,oe=11;n.fillStyle=Y?"rgba(56, 189, 248, 0.92)":ae?"rgba(190, 60, 98, 0.75)":"rgba(46, 117, 182, 0.65)",n.fillRect(F.x-oe*.5,F.y-fe,oe,fe),le>1e-6&&(n.strokeStyle=ae?"rgba(253, 164, 175, 0.78)":"rgba(203, 213, 225, 0.68)",n.lineWidth=1.1,n.strokeRect(F.x-15*.5,F.y-Ce,15,Ce));let he=r?.outputLabels[U]??String(U),Ee=he.includes(" ")&&he.endsWith("Hz")?he.split(" ")[0]:he;if(n.font=Y?'700 10px "JetBrains Mono", monospace':'500 9px "JetBrains Mono", monospace',n.textAlign="center",n.fillStyle=Y?"#38bdf8":ae?"#fda4af":"#94a3b8",n.fillText(Ee,F.x,F.y+14),Y){let Be=s.coherentPowers.reduce((ke,Pe)=>ke+Pe,0),xe=Be>1e-9?(O/Be*100).toFixed(1):"0.0";n.font='700 10px "JetBrains Mono", monospace',n.fillStyle="#e0f2fe",n.fillText(`PRED: ${he} (${xe}%)`,F.x,F.y-fe-8)}}n.strokeStyle="rgba(147, 197, 253, 0.45)",n.lineWidth=1.25,n.beginPath(),n.moveTo(P.x,P.y),n.lineTo(S.x,S.y),n.lineTo(y.x,y.y),n.lineTo(C.x,C.y),n.closePath(),n.stroke(),n.restore()}destroy(){this.cachedPolylines=[]}dispose(){this.destroy()}};var Z0="http://www.w3.org/2000/svg";function an(i,e){let t=document.createElementNS(Z0,i);for(let[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function yi(i){let e=i*100;return e<.05?"0%":e<1?"<1%":e<10?`${e.toFixed(1)}%`:`${Math.round(e)}%`}function K0(i){return!Number.isFinite(i)||i<=0?"0.0\xD7":i>=100?`${Math.round(i)}\xD7`:`${i.toFixed(1)}\xD7`}var Xo=class{constructor(e,t,n){this.modalityPresetButtons=[];this.modalitySlitElements=[];this.modalityAudioBands=[];this.modalityLlmBlankEl=null;this.slitButtons=[];this.slitFillBars=[];this.slitPolarityEls=[];this.slitAlphaBars=[];this.matrixColHeaders=[];this.matrixCells=[];this.logitRows=[];this.logitLabels=[];this.logitCohFills=[];this.logitIncOutlines=[];this.logitRefTicks=[];this.logitValues=[];this.lastModalityKey="";this.lastMatrixScenarioKey="";this.lastActiveScanCol=-1;this.lastComposedRef=null;this.lastSlitMaskKey="";this.lastIncohHeld=!1;this.lastRenderedIncohMode=!1;this.lastRenderedGammaBucket=-1;this.lastGammaOn=-1;this.lastRampPlaying=!1;this.lastRampOrder="";this.cleanupFns=[];this.els=e,this.physics=t,this.callbacks=n;let s=e.railContainer;s.innerHTML="";let r=document.createElement("div");r.className="ls-hud-module ls-hud-modality",r.innerHTML=`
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
    `,this.activeSlitsBadgeEl=a.querySelector('[data-role="active-slits-badge"]');let o=a.querySelector('[data-role="slit-grid"]');this.playRampBtn=a.querySelector('[data-role="play-ramp"]'),this.rampSlider=a.querySelector('[data-role="ramp-slider"]'),this.rampReadoutEl=a.querySelector('[data-role="ramp-val"]'),this.rampOrderBtn=a.querySelector('[data-role="ramp-order"]'),this.gammaToggleBtn=a.querySelector('[data-role="gamma-toggle"]'),this.gammaToggleValEl=a.querySelector('[data-role="gamma-val"]'),this.incohHoldBtn=a.querySelector('[data-role="incoh-hold"]');for(let A=0;A<8;A++){let P=document.createElement("button");P.type="button",P.className="ls-slit-chip",P.setAttribute("role","switch"),P.setAttribute("aria-checked","false"),P.setAttribute("aria-label",`Toggle Slit S${A+1} (double-click to solo)`),P.dataset.slit=String(A);let S=document.createElement("span");S.className="ls-slit-fill",S.setAttribute("aria-hidden","true");let y=document.createElement("span");y.className="ls-slit-pol",y.textContent="+";let C=document.createElement("span");C.className="ls-slit-lbl",C.textContent=`S${A+1}`;let B=document.createElement("span");B.className="ls-slit-alpha",B.setAttribute("aria-hidden","true"),P.appendChild(S),P.appendChild(y),P.appendChild(C),P.appendChild(B),o.appendChild(P),this.slitButtons.push(P),this.slitFillBars.push(S),this.slitPolarityEls.push(y),this.slitAlphaBars.push(B);let E=0,D=!1,G=()=>{E&&(window.clearTimeout(E),E=0)},U=O=>{O.pointerType==="mouse"&&O.button!==0||(D=!1,G(),E=window.setTimeout(()=>{E=0,D=!0,this.callbacks.onSoloSlit(A)},420))},$=()=>{if(D){D=!1;return}this.callbacks.onToggleSlit(A)},F=O=>{O.preventDefault(),G(),this.callbacks.onSoloSlit(A)};P.addEventListener("pointerdown",U),P.addEventListener("pointerup",G),P.addEventListener("pointercancel",G),P.addEventListener("pointerleave",G),P.addEventListener("click",$),P.addEventListener("dblclick",F),this.cleanupFns.push(()=>{G(),P.removeEventListener("pointerdown",U),P.removeEventListener("pointerup",G),P.removeEventListener("pointercancel",G),P.removeEventListener("pointerleave",G),P.removeEventListener("click",$),P.removeEventListener("dblclick",F)})}let l=()=>this.callbacks.onTogglePlayRamp(),c=()=>{this.callbacks.onRampChange(parseFloat(this.rampSlider.value))},h=()=>this.callbacks.onToggleRampOrder(),d=()=>this.callbacks.onToggleWeightGamma(),f=A=>{A!==this.lastIncohHeld&&(this.lastIncohHeld=A,this.incohHoldBtn.classList.toggle("is-held",A),this.incohHoldBtn.setAttribute("aria-pressed",A?"true":"false"),this.callbacks.onIncoherentHoldChange(A))},p=A=>{if(!(A.pointerType==="mouse"&&A.button!==0)){try{this.incohHoldBtn.setPointerCapture(A.pointerId)}catch{}f(!0)}},g=()=>f(!1),v=A=>{(A.code==="Space"||A.code==="Enter")&&(A.preventDefault(),f(!0))},m=A=>{(A.code==="Space"||A.code==="Enter")&&(A.preventDefault(),f(!1))};this.playRampBtn.addEventListener("click",l),this.rampSlider.addEventListener("input",c),this.rampOrderBtn.addEventListener("click",h),this.gammaToggleBtn.addEventListener("click",d),this.incohHoldBtn.addEventListener("pointerdown",p),this.incohHoldBtn.addEventListener("pointerup",g),this.incohHoldBtn.addEventListener("pointercancel",g),this.incohHoldBtn.addEventListener("lostpointercapture",g),this.incohHoldBtn.addEventListener("blur",g),this.incohHoldBtn.addEventListener("keydown",v),this.incohHoldBtn.addEventListener("keyup",m),this.cleanupFns.push(()=>{this.playRampBtn.removeEventListener("click",l),this.rampSlider.removeEventListener("input",c),this.rampOrderBtn.removeEventListener("click",h),this.gammaToggleBtn.removeEventListener("click",d),this.incohHoldBtn.removeEventListener("pointerdown",p),this.incohHoldBtn.removeEventListener("pointerup",g),this.incohHoldBtn.removeEventListener("pointercancel",g),this.incohHoldBtn.removeEventListener("lostpointercapture",g),this.incohHoldBtn.removeEventListener("blur",g),this.incohHoldBtn.removeEventListener("keydown",v),this.incohHoldBtn.removeEventListener("keyup",m)});let u=document.createElement("div");u.className="ls-hud-module ls-hud-matrix",u.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">AI MODEL WEIGHTS \u2192 \u0394n(x,z) MASK</span>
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
    `,this.matrixScanStageEl=u.querySelector('[data-role="scan-stage"]'),this.matrixLayerTagEl=u.querySelector('[data-role="layer-tag"]');let b=u.querySelector('[data-role="col-heads"]');this.matrixGridEl=u.querySelector('[data-role="matrix-grid"]');for(let A=0;A<8;A++){let P=document.createElement("span");P.className="ls-matrix-ch",P.textContent=`S${A+1}`,b.appendChild(P),this.matrixColHeaders.push(P)}for(let A=0;A<8;A++){let P=[];for(let S=0;S<8;S++){let y=document.createElement("span");y.className="ls-matrix-cell",this.matrixGridEl.appendChild(y),P.push(y)}this.matrixCells.push(P)}let _=document.createElement("div");_.className="ls-hud-module ls-hud-phasor",_.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">PHASOR WALK \u03A3 \u03B1\u2098x\u0302\u2098M\u2C7C\u2098</span>
        <span class="ls-hud-fidelity" data-role="phasor-gain">\u0393 1.0\xD7</span>
      </div>
      <div class="ls-phasor-pair" data-role="phasor-pair"></div>
    `,this.phasorGainBadgeEl=_.querySelector('[data-role="phasor-gain"]');let x=_.querySelector('[data-role="phasor-pair"]');this.phasorWinner=this.buildPhasorCard("WINNER (+)","is-winner"),this.phasorCancelled=this.buildPhasorCard("CANCELLED (\u2212)","is-cancelled"),x.appendChild(this.phasorWinner.labelEl.parentElement.parentElement),x.appendChild(this.phasorCancelled.labelEl.parentElement.parentElement);let I=document.createElement("div");I.className="ls-hud-module ls-hud-logits",I.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">DETECTOR READOUT |E(x,L)|\xB2</span>
        <span class="ls-hud-fidelity" data-role="cos-sim">cos 0.00</span>
      </div>
      <div class="ls-top-prediction" data-role="top-box">
        <span class="ls-top-label" data-role="top-label">PREDICTED</span>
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
    `,this.cosSimBadgeEl=I.querySelector('[data-role="cos-sim"]'),this.topPredictionBoxEl=I.querySelector('[data-role="top-box"]'),this.topLabelEl=I.querySelector('[data-role="top-label"]'),this.topPredictionEl=I.querySelector('[data-role="top-token"]'),this.topPeakPctEl=I.querySelector('[data-role="top-peak"]'),this.metricSlitsEl=I.querySelector('[data-role="hm-slits"]'),this.metricGainEl=I.querySelector('[data-role="hm-gain"]'),this.metricRelocatedEl=I.querySelector('[data-role="hm-reloc"]'),this.metricCosineEl=I.querySelector('[data-role="hm-cos"]');let R=I.querySelector('[data-role="logit-list"]');for(let A=0;A<8;A++){let P=document.createElement("div");P.className="ls-logit-row";let S=document.createElement("span");S.className="ls-logit-lbl",S.textContent=`y${A}`;let y=document.createElement("div");y.className="ls-logit-track";let C=document.createElement("div");C.className="ls-logit-inc",C.title="Incoherent sum P_inc / pRef";let B=document.createElement("div");B.className="ls-logit-fill";let E=document.createElement("div");E.className="ls-logit-ref",E.title="Digital reference |W x\u0302|\xB2",y.appendChild(C),y.appendChild(B),y.appendChild(E);let D=document.createElement("span");D.className="ls-logit-val",D.textContent="0%",P.appendChild(S),P.appendChild(y),P.appendChild(D),R.appendChild(P),this.logitRows.push(P),this.logitLabels.push(S),this.logitCohFills.push(B),this.logitIncOutlines.push(C),this.logitRefTicks.push(E),this.logitValues.push(D)}s.appendChild(r),s.appendChild(a),s.appendChild(u),s.appendChild(_),s.appendChild(I),this.els.pdeFooterEl&&(this.els.pdeFooterEl.textContent=this.physics.pde)}buildPhasorCard(e,t){let n=document.createElement("div");n.className=`ls-phasor-card ${t}`;let s=document.createElement("div");s.className="ls-phasor-head";let r=document.createElement("span");r.className="ls-phasor-lbl",r.textContent=e;let a=document.createElement("span");a.className="ls-phasor-mag",a.textContent="|A|=0.00",s.appendChild(r),s.appendChild(a);let o=an("svg",{viewBox:"-1.2 -1.2 2.4 2.4",class:"ls-phasor-svg",role:"img","aria-label":`${e} complex phasor walk`});o.appendChild(an("circle",{cx:0,cy:0,r:1,class:"ls-ph-ring"})),o.appendChild(an("circle",{cx:0,cy:0,r:.5,class:"ls-ph-ring ls-ph-ring-inner"})),o.appendChild(an("line",{x1:-1.12,y1:0,x2:1.12,y2:0,class:"ls-ph-axis"})),o.appendChild(an("line",{x1:0,y1:-1.12,x2:0,y2:1.12,class:"ls-ph-axis"}));let l=[],c=[];for(let f=0;f<8;f++){let p=an("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-step"}),g=an("circle",{cx:0,cy:0,r:.045,class:"ls-ph-dot"});o.appendChild(p),o.appendChild(g),l.push(p),c.push(g)}let h=an("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-resultant"}),d=an("circle",{cx:0,cy:0,r:.085,class:"ls-ph-res-dot"});return o.appendChild(h),o.appendChild(d),n.appendChild(s),n.appendChild(o),{labelEl:r,magEl:a,stepLines:l,stepDots:c,resLine:h,resDot:d}}renderModalityCard(e,t,n,s){let r=e.modality;this.modalitySlitElements=[],this.modalityAudioBands=[],this.modalityLlmBlankEl=null,this.modalityBodyEl.innerHTML="",this.modalityPresetBarEl.innerHTML="",this.modalityPresetButtons=[],r.kind==="image"?(this.modalityKickerEl.textContent="INPUT \xB7 8\xD78 DIGIT",this.modalitySubEl.textContent="BINARY PHASE MASK",this.modalityNoteEl.textContent=r.subtitle||"",this.renderImageModality(r,t)):r.kind==="audio"?(this.modalityKickerEl.textContent="INPUT \xB7 AUDIO WAVE",this.modalitySubEl.textContent=`${(r.sampleRateHz/1e3).toFixed(1)} kHz \xB7 DCT-II`,this.modalityNoteEl.textContent=r.subtitle||"",this.renderAudioModality(r,t,n)):(this.modalityKickerEl.textContent="INPUT \xB7 LLM PROMPT",this.modalitySubEl.textContent="HADAMARD H\u2088",this.modalityNoteEl.textContent=r.subtitle||"",this.renderLlmModality(r,n,s));let a=r.presetLabels;this.modalityPresetBarEl.className=a.length>=6?"ls-preset-bar is-grid":"ls-preset-bar is-row",a.forEach((o,l)=>{let c=document.createElement("button");c.type="button",c.className=`ls-preset-btn${l===t?" is-active":""}`,c.setAttribute("aria-pressed",l===t?"true":"false"),c.textContent=o,c.addEventListener("click",()=>{this.callbacks.onSelectInputPreset(l)}),this.modalityPresetBarEl.appendChild(c),this.modalityPresetButtons.push(c)})}renderImageModality(e,t){let n=Le(t,0,Math.max(0,e.glyphs.length-1)),s=e.glyphs[n]??[],r=document.createElement("div");r.className="ls-digit-wrap";let a=document.createElement("div");a.className="ls-digit-grid",a.setAttribute("role","img"),a.setAttribute("aria-label",`8 by 8 handwritten digit ${e.presetLabels[n]??n} encoded into slits S1 through S8`);for(let l=0;l<8;l++){let c=document.createElement("div");c.className="ls-digit-row",c.dataset.slitRow=String(l),c.title=`Row ${l+1} \u2192 Slit S${l+1} (click to toggle)`,c.addEventListener("click",()=>this.callbacks.onToggleSlit(l));let h=document.createElement("span");h.className="ls-digit-rowtag",h.textContent=`S${l+1}`,c.appendChild(h);let d=s[l]??"........";for(let f=0;f<8;f++){let p=d[f]==="#",g=e.phaseMask[l]?.[f]??1,v=document.createElement("span");v.className=p?g>=0?"ls-digit-px is-lit is-pos":"ls-digit-px is-lit is-neg":"ls-digit-px",c.appendChild(v)}a.appendChild(c),this.modalitySlitElements.push(c)}let o=document.createElement("div");o.className="ls-digit-legend",o.innerHTML=`
      <div class="ls-digit-readout">
        <span class="ls-digit-badge">DIGIT ${e.presetLabels[n]??n}</span>
        <span class="ls-digit-note">S<sub>r+1</sub> = \u03A3<sub>c</sub> px \xB7 K<sub>r,c</sub></span>
      </div>
      <div class="ls-digit-signs">
        <span><i class="ls-sign-pos"></i>+1 (0 rad)</span>
        <span><i class="ls-sign-neg"></i>&minus;1 (&pi; rad)</span>
      </div>
    `,r.appendChild(a),r.appendChild(o),this.modalityBodyEl.appendChild(r)}renderAudioModality(e,t,n){let s=Le(t,0,Math.max(0,e.presetWaveforms.length-1)),r=e.presetWaveforms[s]??[],a=Math.max(1,r.length),o=Math.max(.15,...r.map(v=>Math.abs(v))),l=256,c=66,h=30,d=22,f=an("svg",{viewBox:`0 0 ${l} ${c}`,class:"ls-audio-svg",role:"img","aria-label":`64-sample audio waveform ${e.presetLabels[s]??""} split into 8 slit bands`}),p=l/8;for(let v=0;v<8;v++){let m=(n[v]??0)>=0?"is-pos":"is-neg",u=an("rect",{x:(v*p+.8).toFixed(2),y:2,width:(p-1.6).toFixed(2),height:c-14,rx:2,class:`ls-audio-band ${m}`});u.addEventListener("click",()=>this.callbacks.onToggleSlit(v)),f.appendChild(u),this.modalityAudioBands.push(u);let b=an("text",{x:((v+.5)*p).toFixed(1),y:c-2,"text-anchor":"middle",class:"ls-audio-band-lbl"});b.textContent=`S${v+1}`,f.appendChild(b)}f.appendChild(an("line",{x1:0,y1:h,x2:l,y2:h,class:"ls-audio-zero"}));let g=[];for(let v=0;v<a;v++){let m=(v+.5)/a*l,u=h-r[v]/o*d;g.push(`${m.toFixed(1)},${u.toFixed(1)}`)}f.appendChild(an("polyline",{points:g.join(" "),class:"ls-audio-wave"})),this.modalityBodyEl.appendChild(f)}renderLlmModality(e,t,n){let s=document.createElement("div");s.className="ls-llm-prompt";let r=document.createElement("span");r.className="ls-llm-prefix",r.textContent=e.promptPrefix;let a=document.createElement("span");a.className="ls-llm-blank",a.textContent=`[ ${n||e.promptBlank} ]`,this.modalityLlmBlankEl=a,s.appendChild(r),s.appendChild(a),this.modalityBodyEl.appendChild(s);let o=document.createElement("div");o.className="ls-llm-features";let l=Math.max(.15,...t.map(c=>Math.abs(c)));for(let c=0;c<8;c++){let h=t[c]??0,d=document.createElement("div");d.className=`ls-llm-feat ${h>=0?"is-pos":"is-neg"}`,d.title=`S${c+1}: ${e.featureNames[c]??`f${c}`} (${h>=0?"+":""}${h.toFixed(2)})`,d.addEventListener("click",()=>this.callbacks.onToggleSlit(c));let f=document.createElement("span");f.className="ls-llm-fname",f.textContent=`${c+1}\xB7${e.featureNames[c]??`f${c}`}`;let p=document.createElement("span");p.className="ls-llm-fbar-wrap";let g=document.createElement("span");g.className="ls-llm-fbar",g.style.width=`${Math.round(Le(Math.abs(h)/l,.08,1)*100)}%`,p.appendChild(g),d.appendChild(f),d.appendChild(p),o.appendChild(d),this.modalitySlitElements.push(d)}this.modalityBodyEl.appendChild(o)}updatePhasorPlot(e,t,n,s,r,a){let o=0,l=0;for(let f=0;f<8;f++){let p=n[f]??0,g=s[f]??0,v=Math.hypot(p,g),m=o+p,u=l+g,b=e.stepLines[f],_=e.stepDots[f];if(v>1e-5){let x=Le(o*a,-1.12,1.12),I=Le(-l*a,-1.12,1.12),R=Le(m*a,-1.12,1.12),A=Le(-u*a,-1.12,1.12);b.setAttribute("x1",x.toFixed(3)),b.setAttribute("y1",I.toFixed(3)),b.setAttribute("x2",R.toFixed(3)),b.setAttribute("y2",A.toFixed(3)),b.setAttribute("class",(r[f]??0)>=0?"ls-ph-step is-pos":"ls-ph-step is-neg"),b.style.display="",_.setAttribute("cx",R.toFixed(3)),_.setAttribute("cy",A.toFixed(3)),_.setAttribute("class",(r[f]??0)>=0?"ls-ph-dot is-pos":"ls-ph-dot is-neg"),_.style.display=""}else b.style.display="none",_.style.display="none";o=m,l=u}let c=Math.hypot(o,l),h=Le(o*a,-1.12,1.12),d=Le(-l*a,-1.12,1.12);e.resLine.setAttribute("x2",h.toFixed(3)),e.resLine.setAttribute("y2",d.toFixed(3)),e.resDot.setAttribute("cx",h.toFixed(3)),e.resDot.setAttribute("cy",d.toFixed(3)),e.labelEl.textContent=t,e.magEl.textContent=`|A|=${c.toFixed(2)}`}update(e){let{state:t,meta:n,composed:s,inputVector:r,rampValue:a,rampPlaying:o}=e,l=Le(t.scanZ,0,1),c=l*this.physics.slabLengthMm,h=wi(t.stageProgress),d=Le(s.winnerIndex,0,7),f=Le(s.cancelledIndex,0,7),p=n.outputLabels[d]??`y${d}`,g=n.outputLabels[f]??`y${f}`;this.els.badgeEl&&(this.els.badgeEl.textContent=si[h].topologyBadge),this.els.zScanOverlayEl&&(this.els.zScanOverlayEl.textContent=`z-scan: ${c.toFixed(2)} / ${this.physics.slabLengthMm.toFixed(1)} mm`);let v=Le(Math.floor(l*8),0,7);this.matrixScanStageEl.textContent=`z=${c.toFixed(2)}mm \xB7 col ${v+1}`;let m=`${n.id}:${t.inputPresetIndex}`;m!==this.lastModalityKey?(this.lastModalityKey=m,this.renderModalityCard(n,t.inputPresetIndex,r,p)):this.modalityLlmBlankEl&&n.modality.kind==="llm"&&(this.modalityLlmBlankEl.textContent=`[ ${p} ]`);let u=Math.max(.15,...r.map(B=>Math.abs(B))),b=[],_=0;for(let B=0;B<8;B++){let E=Le(t.slitAlpha[B]??0,0,1),D=r[B]??0,G=E>.12;G&&_++,b.push(`${Math.round(E*20)}:${D>=0?"+":"-"}`);let U=this.slitButtons[B];U.classList.toggle("is-on",G),U.classList.toggle("is-pos",D>=0),U.classList.toggle("is-neg",D<0),U.setAttribute("aria-checked",G?"true":"false");let $=Math.round(Le(Math.abs(D)/u,.08,1)*100);this.slitFillBars[B].style.height=`${$}%`,this.slitPolarityEls[B].textContent=D>=0?"+":"\u2212",this.slitAlphaBars[B].style.transform=`scaleX(${E.toFixed(3)})`}let x=`${_}/8 ON`;this.activeSlitsBadgeEl.textContent=x;let I=`${m}|${b.join(",")}`;if(I!==this.lastSlitMaskKey){this.lastSlitMaskKey=I;for(let B=0;B<8;B++){let E=(t.slitAlpha[B]??0)>.12;this.modalitySlitElements[B]?.classList.toggle("is-slit-on",E),this.modalitySlitElements[B]?.classList.toggle("is-slit-off",!E),this.modalityAudioBands[B]?.classList.toggle("is-slit-on",E),this.modalityAudioBands[B]?.classList.toggle("is-slit-off",!E),this.matrixColHeaders[B]?.classList.toggle("is-slit-on",E),this.matrixColHeaders[B]?.classList.toggle("is-slit-off",!E);for(let D=0;D<8;D++)this.matrixCells[D][B]?.classList.toggle("is-slit-muted",!E)}}let R=Le(a,0,8).toFixed(2);document.activeElement!==this.rampSlider&&this.rampSlider.value!==R&&(this.rampSlider.value=R),this.rampReadoutEl.textContent=Math.abs(a-Math.round(a))<.05?`${Math.round(a)}/8`:`${a.toFixed(1)}/8`,o!==this.lastRampPlaying&&(this.lastRampPlaying=o,this.playRampBtn.classList.toggle("is-active",o),this.playRampBtn.setAttribute("aria-pressed",o?"true":"false"),this.playRampBtn.textContent=o?"Stop":"Play 1\u21928"),t.rampOrder!==this.lastRampOrder&&(this.lastRampOrder=t.rampOrder,this.rampOrderBtn.textContent=t.rampOrder==="center"?"Center":"L\u2192R");let A=Le(t.weightGamma,0,1),P=Math.round(A*100);if(P!==this.lastGammaOn){this.lastGammaOn=P;let B=A>=.5;this.gammaToggleBtn.classList.toggle("is-compiled",B),this.gammaToggleBtn.setAttribute("aria-checked",B?"true":"false"),A<.02?this.gammaToggleValEl.textContent="Blank (\u03B3=0)":A>.98?this.gammaToggleValEl.textContent="Compiled (\u03B3=1)":this.gammaToggleValEl.textContent=`Weights \u03B3=${A.toFixed(2)}`,this.matrixGridEl.classList.toggle("is-blank-slab",A<.08)}let S=`${n.id}`;if(S!==this.lastMatrixScenarioKey){this.lastMatrixScenarioKey=S;let B=n.modality.kind==="image"?"Handwriting Recognition \xB7 8\xD78 Mask":n.modality.kind==="audio"?"Audio Filterbank \xB7 8-pt DCT-II Mask":"Next-Token Projection \xB7 8\xD78 Mask";this.matrixLayerTagEl.textContent=B;let E=.01;for(let D=0;D<8;D++)for(let G=0;G<8;G++)E=Math.max(E,Math.abs(n.weightMatrix[D]?.[G]??0));for(let D=0;D<8;D++)for(let G=0;G<8;G++){let U=n.weightMatrix[D]?.[G]??0,$=Le(Math.abs(U)/E,0,1),F=this.matrixCells[D][G],O=(.14+$*.84).toFixed(2);F.style.backgroundColor=U>=0?`rgba(52, 211, 153, ${O})`:`rgba(251, 113, 133, ${O})`,F.title=`W[${n.outputLabels[D]??D}, S${G+1}] = ${U>=0?"+":""}${U.toFixed(3)}`}}if(v!==this.lastActiveScanCol){if(this.lastActiveScanCol>=0){this.matrixColHeaders[this.lastActiveScanCol]?.classList.remove("is-scan");for(let B=0;B<8;B++)this.matrixCells[B][this.lastActiveScanCol]?.classList.remove("is-scan")}this.matrixColHeaders[v]?.classList.add("is-scan");for(let B=0;B<8;B++)this.matrixCells[B][v]?.classList.add("is-scan");this.lastActiveScanCol=v}let y=t.incoherentCompare>.5,C=A>.15?1:0;if(s!==this.lastComposedRef||y!==this.lastRenderedIncohMode||C!==this.lastRenderedGammaBucket){this.lastComposedRef=s,this.lastRenderedIncohMode=y,this.lastRenderedGammaBucket=C;let B=s.phasorsRe[d]??new Float64Array(8),E=s.phasorsIm[d]??new Float64Array(8),D=s.phasorsRe[f]??new Float64Array(8),G=s.phasorsIm[f]??new Float64Array(8),U=.2;for(let oe of[[B,E],[D,G]]){let he=0,Ee=0;for(let Be=0;Be<8;Be++)he+=oe[0][Be]??0,Ee+=oe[1][Be]??0,U=Math.max(U,Math.hypot(he,Ee))}let $=1/(U*1.12);this.updatePhasorPlot(this.phasorWinner,`WIN \xB7 ${p}`,B,E,r,$),this.updatePhasorPlot(this.phasorCancelled,`CANCEL \xB7 ${g}`,D,G,r,$);let F=K0(s.winnerCoherentGain);this.phasorGainBadgeEl.textContent=`\u0393 ${F}`;let O=Math.max(n.refs.pRef,1e-6),le=Math.max(...n.targetPowers,1e-6),pe=Le((y?s.incoherentPowers[d]:s.coherentPowers[d])/O,0,1.25),fe=A<.5;this.topPredictionBoxEl.classList.toggle("is-uncompiled",fe||y),_===0?(this.topLabelEl.textContent="NO INPUT",this.topPredictionEl.textContent="\u2014",this.topPeakPctEl.textContent="0% pk"):fe?(this.topLabelEl.textContent="BLANK SLAB (\u03B3=0)",this.topPredictionEl.textContent="No weights loaded",this.topPeakPctEl.textContent=`${yi(pe)} raw`):y?(this.topLabelEl.textContent="NO INTERFERENCE",this.topPredictionEl.textContent=`"${p}" (flat)`,this.topPeakPctEl.textContent=`${yi(pe)} inc`):(this.topLabelEl.textContent="PREDICTED",this.topPredictionEl.textContent=`"${p}"`,this.topPeakPctEl.textContent=`${yi(pe)} pk`);for(let oe=0;oe<8;oe++){let he=Le((s.coherentPowers[oe]??0)/O,0,1.15),Ee=Le((s.incoherentPowers[oe]??0)/O,0,1.15),Be=Le((s.digitalRefPowers[oe]??0)/le,0,1),xe=y?Ee:he,ke=_>0&&oe===d;this.logitRows[oe].classList.toggle("is-top",ke),this.logitRows[oe].classList.toggle("is-incoh-mode",y),this.logitLabels[oe].textContent=n.outputLabels[oe]??`y${oe}`,this.logitCohFills[oe].style.width=`${Le(xe*100,xe>1e-4?1.5:0,100).toFixed(1)}%`,this.logitIncOutlines[oe].style.width=`${Le(Ee*100,Ee>1e-4?1.5:0,100).toFixed(1)}%`,this.logitRefTicks[oe].style.left=`${Le(Be*100,0,99).toFixed(1)}%`,this.logitRefTicks[oe].style.opacity=A>.15?"0.92":"0.28",this.logitValues[oe].textContent=yi(xe);let Pe=n.outputLabels[oe]??`y${oe}`;this.logitRows[oe].title=ke?fe?`Sensor "${Pe}": highest raw light (${yi(xe)} of reference) on blank slab (\u03B3=0, no weights)`:`Sensor "${Pe}": MOST LIGHT hitting sensor (${yi(xe)} of reference) \u2192 Prediction`:xe<.04?`Sensor "${Pe}": LEAST LIGHT hitting sensor (${yi(xe)}) \u2014 waves cancel destructively here`:`Sensor "${Pe}": ${yi(xe)} of reference light hitting this photodiode`}let Ce=Le(s.cosineVsDigital,0,1),Y=Le(s.relocatedFractionM*100,0,200),ae=`${s.activeSlitCount}/8`;this.cosSimBadgeEl.textContent=`cos ${Ce.toFixed(3)}`,this.metricSlitsEl.textContent=ae,this.metricGainEl.textContent=F,this.metricRelocatedEl.textContent=`${Y.toFixed(1)}%`,this.metricCosineEl.textContent=Ce.toFixed(3),this.els.slitsFooterEl&&(this.els.slitsFooterEl.textContent=ae),this.els.gainFooterEl&&(this.els.gainFooterEl.textContent=F),this.els.relocatedFooterEl&&(this.els.relocatedFooterEl.textContent=`${Y.toFixed(1)}%`),this.els.fidelityFooterEl&&(this.els.fidelityFooterEl.textContent=`${(Ce*100).toFixed(1)}%`),this.els.latencyFooterEl&&(this.els.latencyFooterEl.textContent=`${n.metrics.opticalLatencyPs.toFixed(1)} ps`)}}destroy(){for(let e of this.cleanupFns)e();this.cleanupFns.length=0}};function Gn(i){return[Le(i?.[0]??0,0,1),Le(i?.[1]??0,0,1),Le(i?.[2]??0,0,1),Le(i?.[3]??0,0,1),Le(i?.[4]??0,0,1),Le(i?.[5]??0,0,1),Le(i?.[6]??0,0,1),Le(i?.[7]??0,0,1)]}function Rr(i,e){let t=i.modality.presetInputs;if(t.length===0)return i.inputVector;let n=Le(Math.round(e),0,t.length-1);return t[n]??i.inputVector}function _i(i){let e=0;for(let t=0;t<8;t++)e+=Le(i[t]??0,0,1);return e}function J0(i){let e=Le(i,0,1)*7,t=Math.floor(e),n=e-t,s=Ht(.18,.88,n);return Le(1+t+s,1,8)}function Gu(i,e,t=!1){if(!t)try{return{engine:new Go(i,e),kind:"webgl"}}catch(s){console.warn("[AsphericLightSurface] WebGL unavailable, falling back to Canvas2D:",s instanceof Error?s.message:String(s))}return{engine:new Wo(i,e),kind:"canvas2d"}}function Ec(){let i=ri(0);return{stageProgress:0,scenarioIndex:0,inputPresetIndex:4,slitAlpha:Gn(i.slitAlpha),weightGamma:i.weightGamma,incoherentCompare:0,rampOrder:"lr",scanZ:.28,opticalPhase:.4,orbitYawOffset:0,orbitPitchOffset:0}}var Xt=null;async function j0(i,e={}){let t=e.bakedBasePath,n=await Jo(t),s=Lr(n.physics),r=Ur(n.physics.nx,n.physics.nz),a=new Map;await Promise.all(n.scenarios.map(async(v,m)=>{let u=await jo(n,m,t);a.set(m,u)}));let{engine:o,kind:l}=Gu(i,n.physics,e.preferCanvas2D);e.ambientCleanMode&&o.setAmbientCleanMode?.(!0);let c=n.scenarios[0];if(!c)throw new Error("Light Surface manifest contains no scenarios");let h={...Ec(),inputPresetIndex:c.modality.defaultPresetIndex},d=null,f="",p=v=>{let m=n.scenarios.length;if(m===0)return;let u=(h.scenarioIndex%m+m)%m,b=n.scenarios[u],_=a.get(u);if(!_)return;let x=Rr(b,h.inputPresetIndex),I=[u,h.inputPresetIndex,Math.round(h.weightGamma*1e3),...h.slitAlpha.map(R=>Math.round(R*1e3))].join("|");(I!==f||!d)&&(f=I,d=Qo(_,s,n.physics,b,x,h.slitAlpha,h.weightGamma,r),o.updateComposed(d,b,x,n.physics)),o.resize(),o.render(h,v)};p();let g={setStage(v){h.stageProgress=Le(v,0,Mn);let m=ri(h.stageProgress);h.slitAlpha=Gn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setStageProgress(v){h.stageProgress=Le(v,0,Mn);let m=ri(h.stageProgress);h.slitAlpha=Gn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setScenario(v){let m=n.scenarios.length;h.scenarioIndex=(v%m+m)%m,h.inputPresetIndex=n.scenarios[h.scenarioIndex]?.modality.defaultPresetIndex??0,p()},setInputPreset(v){let m=n.scenarios[h.scenarioIndex],u=Math.max(0,(m?.modality.presetInputs.length??1)-1);h.inputPresetIndex=Le(Math.round(v),0,u),p()},setSlitAlpha(v){h.slitAlpha=Gn(v),p()},setWeightGamma(v){h.weightGamma=Le(v,0,1),p()},setIncoherentCompare(v){h.incoherentCompare=Le(v,0,1),p()},setAutoTour(){},renderDeterministic(v,m){let u=n.scenarios.length;h.stageProgress=Le(v.stageProgress,0,Mn),h.scenarioIndex=(v.scenarioIndex%u+u)%u;let b=n.scenarios[h.scenarioIndex],_=Math.max(0,(b?.modality.presetInputs.length??1)-1);h.inputPresetIndex=Le(Math.round(v.inputPresetIndex),0,_),h.slitAlpha=Gn(v.slitAlpha),h.weightGamma=Le(v.weightGamma,0,1),h.incoherentCompare=Le(v.incoherentCompare,0,1),h.rampOrder=v.rampOrder==="center"?"center":"lr",h.scanZ=Le(v.scanZ,0,1),h.opticalPhase=v.opticalPhase,h.orbitYawOffset=v.orbitYawOffset??0,h.orbitPitchOffset=v.orbitPitchOffset??0,p(m)},getState(){return{...h,slitAlpha:Gn(h.slitAlpha),activeStage:wi(h.stageProgress),renderer:l}},destroy(){o.destroy()}};return Xt=g,g}async function Vu(i="#light-surface-root",e={}){let t=typeof i=="string"?document.querySelector(i):i;if(!t)throw new Error(`Light Surface mount root not found: ${String(i)}`);let n=t.querySelector('[data-ls="canvas"]'),s=t.querySelector('[data-ls="hud-rail"]');if(!n||!s)throw new Error('Light Surface markup missing [data-ls="canvas"] or [data-ls="hud-rail"]');let r=e.bakedBasePath,a=await Jo(r),o=Lr(a.physics),l=Ur(a.physics.nx,a.physics.nz),c=new Map,h=new Map,d=N=>{let q=c.get(N);if(q)return Promise.resolve(q);let Q=h.get(N);if(Q)return Q;let ue=jo(a,N,r).then(me=>(c.set(N,me),me));return h.set(N,ue),ue};await d(0);for(let N=1;N<a.scenarios.length;N++)d(N);let{engine:f,kind:p}=Gu(n,a.physics,e.preferCanvas2D);e.ambientCleanMode&&f.setAmbientCleanMode?.(!0);let g=t.querySelector('[data-ls="topology-badge"]'),v=t.querySelector('[data-ls="z-scan-overlay"]'),m=t.querySelector('[data-ls="footer-pde"]'),u=t.querySelector('[data-ls="footer-slits"]'),b=t.querySelector('[data-ls="footer-gain"]'),_=t.querySelector('[data-ls="footer-relocated"]'),x=t.querySelector('[data-ls="footer-fidelity"]'),I=t.querySelector('[data-ls="footer-latency"]'),R=t.querySelector('[data-ls="scenario-bar"]'),A=t.querySelector('[data-ls="stage-steps"], [data-ls="chapter-steps"]'),P=t.querySelector('[data-ls="auto-tour"]'),S=Array.from(t.querySelectorAll("[data-ls-stage], [data-ls-chapter]")),y=t.querySelector('[data-ls="mobile-narrative"]'),C=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,B=a.scenarios[0];if(!B)throw new Error("Light Surface manifest contains no scenarios");let E={...Ec(),inputPresetIndex:B.modality.defaultPresetIndex},D=0,G=0,U=0,$=!!e.autoTour,F=0,O=!1,le=!0,pe=!1,fe=0,Ce=0,Y=0,ae=0,oe=!1,he=0,Ee=!0,Be=!1,xe=!1,ke=0,Pe=_i(E.slitAlpha),Xe=6,L=Gn(E.slitAlpha),je=Array.from({length:8},(N,q)=>({active:!1,from:E.slitAlpha[q],to:E.slitAlpha[q],elapsed:0,duration:.28})),ie=E.weightGamma,Z={active:!1,from:E.weightGamma,to:E.weightGamma,elapsed:0,duration:.32},ne=0,ye=Rr(B,E.inputPresetIndex),se=Array.from(ye),w=Array.from(ye),M=Array.from(ye),V=1,te=.2,re="idle",j=1,Ue=0,_e=null,De=.22,Je=.28,ve=null,Ne="",Ge=()=>window.innerWidth>=1024;function Oe(){oe=!0,he=D,$&&et(!1)}function Re(N,q,Q=.28){let ue=Le(q,0,1);if(L[N]=ue,C||O){E.slitAlpha[N]=ue,je[N].active=!1;return}je[N]={active:!0,from:E.slitAlpha[N],to:ue,elapsed:0,duration:Q}}function Qe(N,q=.32){let Q=Le(N,0,1);if(ie=Q,C||O){E.weightGamma=Q,Z.active=!1;return}Z.active=!0,Z.from=E.weightGamma,Z.to=Q,Z.elapsed=0,Z.duration=q}function We(N){for(let q=0;q<8;q++)E.slitAlpha[q]=N[q],L[q]=N[q],je[q].active=!1;Pe=_i(E.slitAlpha)}function ot(N,q=!1){let Q=a.scenarios[E.scenarioIndex];if(!Q)return;let ue=Math.max(0,Q.modality.presetInputs.length-1),me=Le(Math.round(N),0,ue);E.inputPresetIndex=me;let Me=Rr(Q,me);if(q||C||O){se=Array.from(Me),w=Array.from(Me),M=Array.from(Me),V=te,H();return}w=Array.from(se),M=Array.from(Me),V=0}function z(N){let q=a.scenarios.length;if(q===0)return;let Q=(N%q+q)%q;if(d(Q),ze(Q),!(Q===E.scenarioIndex&&re==="idle")){if(C||O){_e=null,re="idle",j=1,d(Q).then(()=>{E.scenarioIndex=Q;let ue=a.scenarios[Q];ot(ue?.modality.defaultPresetIndex??0,!0),H()});return}_e=Q,re!=="fading-out"&&(re="fading-out",Ue=(1-j)*De)}}function Ae(N){N&&Oe(),xe=!0,ke=0,Pe=1,Qe(1,.35),We(Ji(1,E.rampOrder)),C&&(xe=!1,Pe=8,We(Ji(8,E.rampOrder)),E.weightGamma=1,H())}function ee(){xe=!1}let W=new Xo({railContainer:s,badgeEl:g,zScanOverlayEl:v,pdeFooterEl:m,slitsFooterEl:u,gainFooterEl:b,relocatedFooterEl:_,fidelityFooterEl:x,latencyFooterEl:I},a.physics,{onSelectInputPreset(N){O=!1,!Be&&ie<.5&&(Oe(),E.weightGamma=1,ie=1,Z.active=!1,_i(L)<1.5&&We([1,1,1,1,1,1,1,1])),ot(N,!0)},onToggleSlit(N){O=!1,ee(),Oe();let q=L[N]>.5?0:1;Re(N,q,.28),Pe=_i(L),C&&H()},onSoloSlit(N){O=!1,ee(),Oe();for(let q=0;q<8;q++)Re(q,q===N?1:0,.28);Pe=1,C&&H()},onRampChange(N){O=!1,ee(),Oe(),Pe=Le(N,0,8),We(Ji(Pe,E.rampOrder)),H()},onTogglePlayRamp(){O=!1,xe?ee():Ae(!0)},onToggleRampOrder(){O=!1,E.rampOrder=E.rampOrder==="lr"?"center":"lr",(oe||xe)&&We(Ji(Pe,E.rampOrder)),H()},onToggleWeightGamma(){O=!1,Oe();let N=ie>=.5?0:1;Be=N<.5,Qe(N,.32),C&&H()},onIncoherentHoldChange(N){O=!1,ne=N?1:0,C&&(E.incoherentCompare=ne,H())}}),ce=[];R&&(R.setAttribute("role","radiogroup"),R.innerHTML="",a.scenarios.forEach((N,q)=>{let Q=document.createElement("button");Q.type="button",Q.className=`ls-pill-btn${q===0?" is-active":""}`,Q.setAttribute("role","radio"),Q.setAttribute("aria-checked",q===0?"true":"false"),Q.dataset.scenario=String(q),Q.textContent=N.shortName,R.appendChild(Q),ce.push(Q)}));let de=[];A&&(A.innerHTML="",si.forEach((N,q)=>{let Q=document.createElement("button");Q.type="button",Q.className=`ls-step-btn${q===0?" is-active":""}`,Q.setAttribute("role","tab"),Q.setAttribute("aria-selected",q===0?"true":"false"),Q.setAttribute("title",`${N.code} \xB7 ${N.title}`),Q.dataset.stage=String(q),Q.textContent=N.code,A.appendChild(Q),de.push(Q)}));function be(N){if(!y)return;let q=si[N];y.innerHTML=`
      <div class="ls-card-tag">${q.tag}</div>
      <h3 class="ls-card-title">${q.title}</h3>
      <p class="ls-card-lead">${q.lead}</p>
      <p class="ls-card-body">${q.body}</p>
      <div class="ls-card-formula">
        <span>${q.formulaLabel}</span>
        <code>${q.formulaValue}</code>
      </div>
    `}let qe=-1;function $e(N){if(!Ge())return;let q=S.find(Me=>Number(Me.dataset.lsStage??Me.dataset.lsChapter)===N);if(!q)return;ae=performance.now()+1200;let Q=q.getBoundingClientRect(),ue=Math.max(92,(window.innerHeight-Q.height)*.42),me=window.scrollY+Q.top-ue;window.scrollTo({top:Math.max(0,me),behavior:"smooth"})}function Se(N,q=!1){let Q=wi(N);!q&&Q===Y||(Y=Q,S.forEach(ue=>{let me=ue.dataset.lsStage??ue.dataset.lsChapter,Me=Number(me);ue.classList.toggle("is-active",Me===Q)}),de.forEach((ue,me)=>{let Me=me===Q;ue.classList.toggle("is-active",Me),ue.setAttribute("aria-selected",Me?"true":"false")}),be(Q))}function ze(N){ce.forEach((q,Q)=>{let ue=Q===N;q.classList.toggle("is-active",ue),q.setAttribute("aria-checked",ue?"true":"false")})}function et(N){if($=N,t?.classList.toggle("is-auto-tour",N),P&&(P.classList.toggle("is-active",N),P.setAttribute("aria-pressed",N?"true":"false"),P.textContent=N?"Tour: On":"Auto-Tour"),N){oe=!1,Be=!1,ee();let q=wi(E.stageProgress);F=q*6.6,qe=q,$e(q)}else qe=-1}function pt(N,q=!1,Q=!1){let ue=Le(N,0,Mn);if(et(!1),oe=!1,ee(),D=ue,ue<5&&(Ee=!0),q||C){E.stageProgress=ue;let me=ri(ue);We(me.slitAlpha),E.weightGamma=me.weightGamma,ie=me.weightGamma,Z.active=!1}Q&&Ge()&&$e(ue),Se(ue),(q||C)&&H()}ce.forEach((N,q)=>{N.addEventListener("click",()=>{O=!1,z(q)})}),de.forEach((N,q)=>{N.addEventListener("click",()=>{O=!1,pt(q,!1,!0)})}),S.forEach(N=>{let q=()=>{O=!1;let Q=Number(N.dataset.lsStage??N.dataset.lsChapter);pt(Q,!1,!0)};N.addEventListener("click",q),N.addEventListener("keydown",Q=>{(Q.key==="Enter"||Q.key===" ")&&(Q.preventDefault(),q())})}),P&&P.addEventListener("click",()=>{O=!1,et(!$)});let yt=N=>{if(!le||O||N.metaKey||N.ctrlKey||N.altKey)return;let q=N.target;if(q&&(q.tagName==="INPUT"||q.tagName==="TEXTAREA"||q.tagName==="SELECT"||q.isContentEditable))return;let Q=-1;if(N.code.startsWith("Digit")&&N.code.length===6){let ue=Number(N.code.charAt(5));ue>=1&&ue<=8&&(Q=ue-1)}else N.key>="1"&&N.key<="8"&&(Q=Number(N.key)-1);if(Q>=0&&Q<8){if(N.preventDefault(),ee(),Oe(),N.shiftKey){for(let ue=0;ue<8;ue++)Re(ue,ue===Q?1:0,.28);Pe=1}else{let ue=L[Q]>.5?0:1;Re(Q,ue,.28),Pe=_i(L)}C&&H()}};window.addEventListener("keydown",yt);let _t=n.parentElement,Et=t.querySelector('[data-ls="hover-tooltip"]'),qt=!1,Mi=0,Rn=0,Si=0,Vn=0,In=()=>{Et&&(Et.hidden=!0),f.setHoveredTarget?.(null,-1),n.style.cursor=qt?"grabbing":"grab"},bi=N=>{if(!(N.button!==0&&N.pointerType==="mouse")){qt=!0,Mi=N.clientX,Rn=N.clientY,Si=G,Vn=U,In(),n.classList.add("is-dragging");try{n.setPointerCapture(N.pointerId)}catch{}}},Zi=N=>{if(qt){let Ze=N.clientX-Mi,Ye=N.clientY-Rn;G=Le(Si-Ze*.0042,-.58,.58),U=Le(Vn+Ye*.0028,-.26,.34),C&&(E.orbitYawOffset=G,E.orbitPitchOffset=U,H());return}if(N.pointerType!=="mouse"||!Et||!_t)return;let q=f.pickHoverTarget?.(N.clientX,N.clientY)??null;if(!q){In();return}f.setHoveredTarget?.(q.kind,q.index),n.style.cursor="pointer",Et.className=`ls-hover-tooltip is-${q.tone}`,Et.innerHTML=`
      <span class="ls-tt-badge">${q.badge}</span>
      <span class="ls-tt-title">${q.title}</span>
      <span class="ls-tt-metric">${q.metric}</span>
      <span class="ls-tt-desc">${q.description}</span>
    `,Et.hidden=!1;let Q=_t.getBoundingClientRect(),ue=Et.offsetWidth||236,me=Et.offsetHeight||86,Me=N.clientX-Q.left+14,Ve=N.clientY-Q.top-me-12;Me+ue>Q.width-10&&(Me=Math.max(10,N.clientX-Q.left-ue-14)),Ve<42&&(Ve=Math.min(Q.height-me-10,N.clientY-Q.top+16)),Et.style.transform=`translate(${Math.round(Me)}px, ${Math.round(Ve)}px)`},Wn=N=>{if(qt){qt=!1,n.classList.remove("is-dragging"),n.style.cursor="grab";try{n.releasePointerCapture(N.pointerId)}catch{}}},Ki=()=>{G=0,U=0,C&&(E.orbitYawOffset=0,E.orbitPitchOffset=0,H())};n.addEventListener("pointerdown",bi),n.addEventListener("pointermove",Zi),n.addEventListener("pointerup",Wn),n.addEventListener("pointercancel",Wn),n.addEventListener("pointerleave",In),n.addEventListener("dblclick",Ki);let Ei=!1,gt=()=>{if(Ei=!1,O||$||!Ge()||S.length<2||performance.now()<ae)return;let N=window.innerHeight*.42,q=S.map(ue=>{let me=ue.getBoundingClientRect();return me.top+me.height*.42}),Q=0;if(N<=q[0])Q=0;else{let ue=q.length-1;if(N>=q[ue])Q=Math.min(Mn,ue);else for(let me=0;me<ue;me++)if(N>=q[me]&&N<=q[me+1]){let Me=Math.max(1,q[me+1]-q[me]);Q=me+Le((N-q[me])/Me,0,1);break}}D=Le(Q,0,Mn),oe&&Math.abs(D-he)>.5&&(oe=!1,ee()),D<4.2&&(Ee=!0)},ii=()=>{Ei||(Ei=!0,window.requestAnimationFrame(gt))},T=N=>{if(!$)return;let q=N.target;q&&s.contains(q)||et(!1)};window.addEventListener("scroll",ii,{passive:!0}),window.addEventListener("wheel",T,{passive:!0}),window.addEventListener("touchmove",T,{passive:!0});let X=n.parentElement??t,K=new ResizeObserver(()=>{f.resize(),H()});K.observe(X);let J=new IntersectionObserver(N=>{le=N[0]?.isIntersecting??!0},{threshold:.02});J.observe(t);function H(){let N=a.scenarios.length;if(N===0)return;let q=(E.scenarioIndex%N+N)%N,Q=a.scenarios[q],ue=c.get(q);if(!ue)return;let me=[E.slitAlpha[0]*j,E.slitAlpha[1]*j,E.slitAlpha[2]*j,E.slitAlpha[3]*j,E.slitAlpha[4]*j,E.slitAlpha[5]*j,E.slitAlpha[6]*j,E.slitAlpha[7]*j],Me=[q,Math.round(E.weightGamma*1e3),...me.map(Ye=>Math.round(Ye*1e3)),...se.map(Ye=>Math.round(Ye*1e3))].join("|"),Ve;Me!==Ne||!ve?(Ne=Me,Ve=Qo(ue,o,a.physics,Q,se,me,E.weightGamma,l),ve=Ve,f.updateComposed(Ve,Q,se,a.physics)):Ve=ve;let Ze=j<.999?{...E,slitAlpha:me}:E;f.render(Ze),W.update({state:Ze,meta:Q,composed:Ve,inputVector:se,rampValue:Pe,rampPlaying:xe}),Se(E.stageProgress)}be(0),f.resize(),gt(),E.stageProgress=D;let ge=ri(E.stageProgress);We(ge.slitAlpha),E.weightGamma=ge.weightGamma,ie=ge.weightGamma,H(),t.setAttribute("data-ls-ready",p);let we=N=>{if(pe)return;if(fe=window.requestAnimationFrame(we),O||!le){Ce=N;return}let q=Ce>0?Math.min(.05,(N-Ce)*.001):.016;if(Ce=N,C)return;if(E.scanZ=(E.scanZ+q*.145)%1,E.opticalPhase+=q*2.15,$){F+=q;let me=6.6,Me=me*6,Ve=Math.floor((F-q)/Me);if(Math.floor(F/Me)>Ve&&a.scenarios.length>1){let Ft=((_e??E.scenarioIndex)+1)%a.scenarios.length;z(Ft),Ee=!0}let Ye=F%Me,He=Math.floor(Ye/me),Mt=Ye%me/me,rt=Ht(.76,1,Mt);He<5?D=He+rt:D=5*(1-rt),He!==qe&&(qe=He,$e(He))}if(re==="fading-out"){Ue+=q;let me=Le(Ue/De,0,1);if(j=1-Ht(0,1,me),me>=1&&_e!==null&&c.has(_e)){E.scenarioIndex=_e,_e=null;let Me=a.scenarios[E.scenarioIndex];E.inputPresetIndex=Me?.modality.defaultPresetIndex??0;let Ve=Rr(Me,E.inputPresetIndex);se=Array.from(Ve),w=Array.from(Ve),M=Array.from(Ve),V=te,re="fading-in",Ue=0,j=0}}else if(re==="fading-in"){Ue+=q;let me=Le(Ue/Je,0,1);j=Ht(0,1,me),me>=1&&(j=1,re="idle")}if(V<te){V=Math.min(te,V+q);let me=Ht(0,1,V/te);for(let Me=0;Me<8;Me++)se[Me]=(w[Me]??0)+((M[Me]??0)-(w[Me]??0))*me}let Q=1-Math.exp(-q*8.5);E.stageProgress+=(D-E.stageProgress)*Q,E.orbitYawOffset=(E.orbitYawOffset??0)+(G-(E.orbitYawOffset??0))*Q,E.orbitPitchOffset=(E.orbitPitchOffset??0)+(U-(E.orbitPitchOffset??0))*Q;let ue=ne>E.incoherentCompare?22:16;if(E.incoherentCompare+=(ne-E.incoherentCompare)*(1-Math.exp(-q*ue)),Math.abs(ne-E.incoherentCompare)<.002&&(E.incoherentCompare=ne),!oe&&!xe&&Ee&&E.stageProgress>=4.72&&(Ee=!1,E.rampOrder="lr",Ae(!1)),xe){ke+=q;let Me=Le(ke/($?4.2:Xe),0,1);Pe=J0(Me);let Ve=Ji(Pe,E.rampOrder);for(let Ze=0;Ze<8;Ze++)E.slitAlpha[Ze]=Ve[Ze],L[Ze]=Ve[Ze],je[Ze].active=!1;if(Z.active){Z.elapsed=Math.min(Z.duration,Z.elapsed+q);let Ze=Ht(0,1,Z.elapsed/Z.duration);E.weightGamma=Z.from+(Z.to-Z.from)*Ze,Z.elapsed>=Z.duration&&(Z.active=!1)}Me>=1&&(xe=!1,Pe=8,We([1,1,1,1,1,1,1,1]))}else if(oe){for(let me=0;me<8;me++){let Me=je[me];if(Me.active){Me.elapsed=Math.min(Me.duration,Me.elapsed+q);let Ve=Ht(0,1,Me.elapsed/Me.duration);E.slitAlpha[me]=Me.from+(Me.to-Me.from)*Ve,Me.elapsed>=Me.duration&&(E.slitAlpha[me]=Me.to,Me.active=!1)}}if(Z.active){Z.elapsed=Math.min(Z.duration,Z.elapsed+q);let me=Ht(0,1,Z.elapsed/Z.duration);E.weightGamma=Z.from+(Z.to-Z.from)*me,Z.elapsed>=Z.duration&&(E.weightGamma=Z.to,Z.active=!1)}Pe=_i(E.slitAlpha)}else{let me=ri(E.stageProgress),Me=1-Math.exp(-q*11);for(let Ve=0;Ve<8;Ve++)E.slitAlpha[Ve]+=(me.slitAlpha[Ve]-E.slitAlpha[Ve])*Me,L[Ve]=me.slitAlpha[Ve],je[Ve].active=!1;E.weightGamma+=(me.weightGamma-E.weightGamma)*Me,ie=me.weightGamma,Z.active=!1,Pe=_i(E.slitAlpha)}H()};C||(fe=window.requestAnimationFrame(we));let Fe={setStage(N,q=!1){O=!1,pt(N,q,!1)},setStageProgress(N){O=!1,et(!1),oe=!1,ee(),D=Le(N,0,Mn),E.stageProgress=D;let q=ri(E.stageProgress);We(q.slitAlpha),E.weightGamma=q.weightGamma,ie=q.weightGamma,H()},setScenario(N){O=!1,z(N)},setInputPreset(N){O=!1,ot(N)},setSlitAlpha(N){O=!1,ee(),Oe();let q=Gn(N);for(let Q=0;Q<8;Q++)Re(Q,q[Q],.28);Pe=_i(q),C&&H()},setWeightGamma(N){O=!1,Oe(),Qe(N,.32),C&&H()},setIncoherentCompare(N){O=!1,ne=Le(N,0,1),C&&(E.incoherentCompare=ne,H())},setAutoTour(N){O=!1,et(N)},renderDeterministic(N){O=!0,$=!1,xe=!1,oe=!0,re="idle",j=1,_e=null;let q=a.scenarios.length;E.stageProgress=Le(N.stageProgress,0,Mn),D=E.stageProgress,E.scenarioIndex=(N.scenarioIndex%q+q)%q;let Q=a.scenarios[E.scenarioIndex],ue=Math.max(0,(Q?.modality.presetInputs.length??1)-1);E.inputPresetIndex=Le(Math.round(N.inputPresetIndex),0,ue);let me=Rr(Q,E.inputPresetIndex);se=Array.from(me),w=Array.from(me),M=Array.from(me),V=te,We(Gn(N.slitAlpha)),E.weightGamma=Le(N.weightGamma,0,1),ie=E.weightGamma,Z.active=!1,E.incoherentCompare=Le(N.incoherentCompare,0,1),ne=E.incoherentCompare,E.rampOrder=N.rampOrder==="center"?"center":"lr",E.scanZ=Le(N.scanZ,0,1),E.opticalPhase=N.opticalPhase,E.orbitYawOffset=N.orbitYawOffset??0,E.orbitPitchOffset=N.orbitPitchOffset??0,G=E.orbitYawOffset,U=E.orbitPitchOffset,ze(E.scenarioIndex),Se(E.stageProgress,!0),f.resize(),c.has(E.scenarioIndex)?H():d(E.scenarioIndex).then(()=>H())},getState(){return{...E,slitAlpha:Gn(E.slitAlpha),activeStage:wi(E.stageProgress),renderer:p}},destroy(){pe=!0,fe&&window.cancelAnimationFrame(fe),window.removeEventListener("scroll",ii),window.removeEventListener("wheel",T),window.removeEventListener("touchmove",T),window.removeEventListener("keydown",yt),n.removeEventListener("pointerdown",bi),n.removeEventListener("pointermove",Zi),n.removeEventListener("pointerup",Wn),n.removeEventListener("pointercancel",Wn),n.removeEventListener("pointerleave",In),n.removeEventListener("dblclick",Ki),K.disconnect(),J.disconnect(),W.destroy(),f.destroy(),Xt===Fe&&(Xt=null)}};return Xt=Fe,window.__ASPHERIC_CONTROLLER__=Fe,Fe}function Q0(i,e){Xt?.setStage(i,e)}function ev(i){Xt?.setStageProgress(i)}function tv(i){Xt?.setScenario(i)}function nv(i){Xt?.setInputPreset(i)}function iv(i){Xt?.setSlitAlpha(i)}function sv(i){Xt?.setWeightGamma(i)}function rv(i){Xt?.setIncoherentCompare(i)}function av(i){Xt?.setAutoTour(i)}function ov(i){Xt?.renderDeterministic(i)}function lv(){return Xt?Xt.getState():{...Ec(),activeStage:0,renderer:"webgl"}}function cv(){Xt?.destroy()}if(typeof document<"u"){let i=()=>{if(window.__ASPHERIC_MANUAL_MOUNT__)return;let e=document.getElementById("light-surface-root");e&&Vu(e)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}return Zu(hv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
