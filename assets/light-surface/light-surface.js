"use strict";var AsphericLightSurface=(()=>{var $o=Object.defineProperty;var Wu=Object.getOwnPropertyDescriptor;var Xu=Object.getOwnPropertyNames;var qu=Object.prototype.hasOwnProperty;var $u=(i,e)=>{for(var t in e)$o(i,t,{get:e[t],enumerable:!0})},Yu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Xu(e))!qu.call(i,s)&&s!==t&&$o(i,s,{get:()=>e[s],enumerable:!(n=Wu(e,s))||n.enumerable});return i};var Zu=i=>Yu($o({},"__esModule",{value:!0}),i);var hv={};$u(hv,{CHAPTERS:()=>oi,STAGES:()=>Tc,createStandaloneEngine:()=>j0,destroy:()=>cv,getState:()=>lv,mountLightSurface:()=>Gu,renderDeterministic:()=>ov,setAutoTour:()=>av,setIncoherentCompare:()=>rv,setInputPreset:()=>nv,setScenario:()=>tv,setSlitAlpha:()=>iv,setStage:()=>Q0,setStageProgress:()=>ev,setWeightGamma:()=>sv});var Ku=[0,1,2,3,4,5,6,7],Ju=[3,4,2,5,1,6,0,7],oi=[{index:0,code:"01",tag:"[01 / SINGLE-SLIT FAN]",shortLabel:"Single Slit",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 SINGLE-SLIT FAN",title:"Phase-Encoded Inputs & Single-Slit Diffraction",lead:"Optical phase (0 rad = +1, \u03C0 rad = \u22121) compresses 64 image pixels into 8 signed laser slits \u2014 starting with Slit 4 alone on blank LiNbO\u2083 (\u03B3 = 0).",body:"Rather than needing one physical waveguide per pixel, a passive binary phase plate K \u2208 {\u22121, +1}\u2078\u02E3\u2078 flips the optical phase of selected pixels by \u03C0 before summing each row into slits S1\u2013S8 (S_{r+1} = \u03A3_c px_{r,c}\xB7K_{r,c}). Encoding signed data in phase multiplies input capacity per slit. With only Slit 4 active and zero programmed weights, 1550 nm light spreads into a wide Huygens fan across the eight sensors.",formulaLabel:"PHASE ENCODING & SINGLE-SLIT FAN",formulaValue:"S_{r+1} = \u03A3_c px_{r,c}\xB7K_{r,c} (0 / \u03C0),   E = x\u0302\u2084\xB7G\u2084\u2070(x,z),   \u03B3 = 0",accentColor:"#38bdf8",camera:{eye:[-7.2,5.3,8.15],target:[0,.14,-.35],fov:38}},{index:1,code:"02",tag:"[02 / MULTI-SLIT INTERFERENCE]",shortLabel:"Young Fringes",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 YOUNG FRINGES",title:"Multi-Slit Interference & Talbot Carpet",lead:"Slits S5, S3, and S6 ignite sequentially \u2014 carving unmistakable Young interference fringes and dark nodal valleys.",body:"Even on blank LiNbO\u2083 (\u03B3 = 0), overlapping coherent beams immediately interfere inside the crystal. Mid-slab between z \u2248 0.59 L and 0.71 L, constructive ridges and deep zero-intensity nodal valleys self-assemble into a Talbot carpet \u2014 the raw wave-optics substrate of linear superposition.",formulaLabel:"MULTI-SLIT SUPERPOSITION",formulaValue:"E(x, z) = \u03A3\u2098 \u03B1\u2098 x\u0302\u2098 G\u2098\u2070(x, z),   Talbot z \u2248 0.59\u20130.71 L",accentColor:"#60a5fa",camera:{eye:[-6.45,5.6,7.8],target:[0,.18,.12],fov:37}},{index:2,code:"03",tag:"[03 / WEIGHT COMPILATION]",shortLabel:"Pockels Cutaway",topologyCode:"V03",topologyBadge:"V03 \xB7 EXPLODED POCKELS CUTAWAY",title:"AI Model Weights Compiled as \u0394n(x, z) Mask",lead:"All eight phase-encoded slits engage as pre-calculated AI model weights project onto the crystal (\u03B3: 0 \u2192 1), bending flat light into a sharp prediction.",body:"A projected control pattern drives the electro-optic Pockels effect (r\u2083\u2083 = 30.8 pm/V), writing positive (+\u0394n, emerald) and negative (\u2212\u0394n, coral) refractive-index regions directly across the LiNbO\u2083 slab. Pre-calculated model weights \u2014 whether a handwriting recognizer, audio DCT filterbank, or linear token projection \u2014 compile straight into this optical mask, refracting coherent light onto the winning sensor and reprogramming milliseconds later.",formulaLabel:"POCKELS COUPLING",formulaValue:"\u0394n(x, z) = \u2212\xBD n\u2080\xB3 r\u2083\u2083 E_ctrl(x, z) \u21D0 W,   \u03B3: 0 \u2192 1",accentColor:"#34d399",camera:{eye:[-8.75,4.95,6.25],target:[0,.62,0],fov:39}},{index:3,code:"04",tag:"[04 / SIGNED ADDITION & SUBTRACTION]",shortLabel:"Phase + Veil",topologyCode:"V07",topologyBadge:"V07 \xB7 COMPLEX PHASE + GHOST VEIL",title:"Phase Arithmetic: Addition (+) & Subtraction (\u2212)",lead:"Phase-shifted waves relocate light \u0394I = I_coh \u2212 I_inc against the ghost incoherent veil \u2014 concentrating brightness on the prediction and darkening wrong sensors.",body:"Because light is a complex wave, phase carries sign: in-phase crests add constructively (+), while \u03C0-shifted waves cancel destructively (\u2212) so almost no light hits wrong output sensors. Inspect the live phasor walk: at the brightest sensor (the prediction), all eight slit arrows align tip-to-tail into a long vector; at the darkest sensors, opposing arrows curl back near zero to execute exact signed subtraction in flight.",formulaLabel:"INTERFERENCE EXCESS",formulaValue:"\u0394I = I_coh \u2212 I_inc = |\u03A3\u2098 E\u2098|\xB2 \u2212 \u03A3\u2098 |E\u2098|\xB2",accentColor:"#a78bfa",camera:{eye:[-6.65,4.25,7.75],target:[0,.28,.15],fov:38}},{index:4,code:"05",tag:"[05 / CONVERGENCE METROLOGY]",shortLabel:"Poynting Flow",topologyCode:"V10",topologyBadge:"V10 \xB7 ISO-CONTOURS + POYNTING FLOW",title:"Iso-Contours & Poynting Flux Convergence",lead:"Precision 3D elevation contours and Poynting streamlines track divergence (\u03BA < 0) into detector convergence (\u03BA > 0).",body:"Sub-pixel topographic contours map constant-intensity wavefronts across the 4 mm slab while exact Poynting flux streamlines follow energy transport \u03C8(x, z). Light diverges outward from all eight input slits (\u03BA < 0) before the compiled refractive-index landscape funnels power into a sharp convergence basin (\u03BA > 0) onto the winning photodiode.",formulaLabel:"POYNTING CONVERGENCE",formulaValue:"v = J\u2093 / I,   \u03BA = \u2212\u2202\u2093v   (\u03BA < 0 fan \u2192 \u03BA > 0 focus)",accentColor:"#bae6fd",camera:{eye:[-4.25,8.35,7.6],target:[0,.15,0],fov:37}},{index:5,code:"06",tag:"[06 / SUPERPOSITION & PREDICTION]",shortLabel:"Logit Pillars",topologyCode:"V04",topologyBadge:"V04 \xB7 RIDGELINES + 3D LOGIT PILLARS",title:"1 \u2192 8 Superlinear Buildup & 3D Logit Readout",lead:"Step slits 1 through 8 left-to-right and watch the winning 3D crystal pillar climb superlinearly over ghost wire pillars.",body:'Because coherent amplitudes sum before squaring, activating slits sequentially boosts the winning detector quadratically (~2% \u2192 12% \u2192 27% \u2192 48% \u2192 100%) \u2014 achieving 33\xD7\u201364\xD7 coherent gain over the ghost incoherent wire pillars while wrong classes remain dark. Scrub 1 \u2192 8, solo individual slits, or hold "No Interference" to inspect the optical multiply live.',formulaLabel:"COHERENT SUPERLINEAR GAIN",formulaValue:"P_coh(k) = |\u03A3\u2098\u208C\u2081\u1D4F A\u2098|\xB2 \u221D k\xB2   (33\xD7\u201364\xD7 vs P_inc)",accentColor:"#38bdf8",camera:{eye:[-6.75,5.15,9.6],target:[.05,.34,.45],fov:39}}],Tc=oi,wn=5;function Le(i,e,t){return i<e?e:i>t?t:i}function zt(i,e,t){if(e===i)return t<i?0:1;let n=Le((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Ji(i,e="lr"){let t=Le(i,0,8),n=e==="center"?Ju:Ku,s=[0,0,0,0,0,0,0,0];for(let r=0;r<8;r++){let a=n[r];s[a]=zt(r,r+1,t)}return s}function li(i){let e=Le(i,0,wn),t=[0,0,0,1,0,0,0,0],n=0;if(e<=1)t[3]=1,t[4]=zt(.14,.4,e),t[2]=zt(.4,.66,e),t[5]=zt(.66,.94,e),n=0;else if(e<=2){let s=e-1;t[3]=1,t[4]=1,t[2]=1,t[5]=1;let r=zt(.04,.34,s),a=zt(.2,.5,s);t[1]=r,t[6]=r,t[0]=a,t[7]=a,n=zt(.32,.96,s)}else t[0]=1,t[1]=1,t[2]=1,t[3]=1,t[4]=1,t[5]=1,t[6]=1,t[7]=1,n=1;return{slitAlpha:t,weightGamma:n}}function wi(i){return Le(Math.round(i),0,wn)}var ju=new Uint8Array(new Uint16Array([255]).buffer)[0]===255,Yo=null;function Qu(){let i=new Float32Array(65536);for(let e=0;e<65536;e++){let t=e>>>15&1,n=e>>>10&31,s=e&1023,r;n===0?s===0?r=t?-0:0:r=(t?-1:1)*s*5960464477539063e-23:n===31?r=s===0?t?-1/0:1/0:Number.NaN:r=(t?-1:1)*Math.pow(2,n-15)*(1+s*.0009765625),i[e]=r}return i}function ed(){return Yo||(Yo=Qu()),Yo}var wc=new Float32Array(1),td=new Uint32Array(wc.buffer);function Ac(i){wc[0]=i;let e=td[0],t=e>>>16&32768,n=e&2147483647;if(n>=2139095040)return n>2139095040?t|32256|n>>>13&1023:t|31744;if(n>1199566847)return t|31744;if(n<947912704){if(n<855638016)return t;let l=n>>>23,c=n&8388607|8388608,h=126-l,d=1<<h-1,f=c>>>h&1,p=c+d-1+f>>>h;return t|p}let s=(n>>>23)-112,r=n&8388607,a=r>>>13&1,o=r+4095+a;return o>=8388608?t|s+1<<10:t|s<<10|o>>>13}function nd(i){if(typeof atob=="function"){let n=atob(i),s=n.length,r=new Uint8Array(s);for(let a=0;a<s;a++)r[a]=n.charCodeAt(a);return r.buffer}let e=Buffer.from(i,"base64"),t=new Uint8Array(e.byteLength);return t.set(e),t.buffer}function id(i){if(typeof i=="string")return nd(i);if(i instanceof Uint8Array){let e=new Uint8Array(i.byteLength);return e.set(i),e.buffer}return i}function Cc(i,e){if(ju){let s=new Uint16Array(i,0,e),r=new Uint16Array(e);return r.set(s),r}let t=new DataView(i),n=new Uint16Array(e);for(let s=0;s<e;s++)n[s]=t.getUint16(s*2,!0);return n}function Rc(i,e,t,n="scenario.green.f16"){let s=e*t,r=4*s*4,a=r*2;if(i.byteLength<a)throw new Error(`Green's basis binary ${n} truncated: got ${i.byteLength} bytes, expected ${a}`);let o=Cc(i,r),l=ed(),c=new Array(8),h=new Array(8);for(let d=0;d<8;d++)c[d]=new Float32Array(s),h[d]=new Float32Array(s);for(let d=0;d<4;d++){let f=d<<1,p=f+1,g=c[f],v=h[f],m=c[p],u=h[p],b=d*s*4;for(let _=0;_<s;_++){let x=b+(_<<2);g[_]=l[o[x]],v[_]=l[o[x+1]],m[_]=l[o[x+2]],u[_]=l[o[x+3]]}}return{greenRe:c,greenIm:h,greenHalfRaw:o}}function Ic(i,e,t,n){let s=t*n,r=s*2;if(i.byteLength<r)throw new Error(`Delta-n binary ${e.deltaNFile} truncated: got ${i.byteLength} bytes, expected ${r}`);let a=Cc(i,s),o=new Float32Array(s),l=1/65535,c=e.refs.dnMin,h=e.refs.dnMax-c,d=1/Math.max(e.refs.dnAbsMax,Math.abs(c),Math.abs(e.refs.dnMax),1e-12);for(let f=0;f<s;f++){let g=(c+a[f]*l*h)*d;o[f]=g<-1?-1:g>1?1:g}return o}function Lr(i){let{nx:e,nz:t,kDiff:n,modeSigma:s,channelX:r}=i,a=r.length,o=e*t,l=2/e,c=1/Math.max(1,t-1),h=s*s,d=1/h,f=new Float64Array(e);for(let m=0;m<e;m++)f[m]=-1+(m+.5)*l;let p=new Array(a),g=new Array(a),v=new Float64Array(a);for(let m=0;m<a;m++){p[m]=new Float32Array(o),g[m]=new Float32Array(o);let u=r[m],b=0;for(let _=0;_<e;_++){let x=f[_]-u;b+=Math.exp(-x*x*d)}v[m]=1/Math.sqrt(Math.max(l*b,1e-18))}for(let m=0;m<t;m++){let u=m*c,b=h,_=2*n*u,x=b*b+_*_,R=Math.sqrt(x),C=Math.sqrt(h/R),w=.5*Math.atan2(_,b),P=C*Math.cos(w),S=-C*Math.sin(w),y=.5/x,I=b*y,O=_*y,F=Math.sqrt(24/I),N=1/l,z=m*e;for(let U=0;U<a;U++){let G=r[U],D=v[U],A=D*P,re=D*S,ue=p[U],de=g[U],Te=Math.max(0,Math.floor((G-F+1)*N)),Y=Math.min(e-1,Math.ceil((G+F+1)*N));for(let Z=Te;Z<=Y;Z++){let le=f[Z]-G,he=le*le,we=he*I;if(we>24)continue;let He=Math.exp(-we),ye=he*O,Ge=Math.cos(ye),Oe=Math.sin(ye);ue[z+Z]=He*(A*Ge-re*Oe),de[z+Z]=He*(A*Oe+re*Ge)}}}return{nx:e,nz:t,greenRe:p,greenIm:g}}function Pr(){return typeof window<"u"&&window.__ASPHERIC_BAKED_DATA__?window.__ASPHERIC_BAKED_DATA__:null}function Ir(i,e){let t=i.binaries?.[e];return t?id(t):null}var Zo=new Map,Ai=!1;function Pc(i){if(typeof document>"u")return Promise.reject(new Error(`Cannot load script fallback ${i} without DOM`));let e=Zo.get(i);if(e)return e;let t=new Promise((n,s)=>{let r=document.createElement("script");r.src=i,r.async=!0,r.onload=()=>n(),r.onerror=()=>{Zo.delete(i),s(new Error(`Failed to load JS fallback payload: ${i}`))},document.head.appendChild(r)});return Zo.set(i,t),t}async function sd(i){let e=Pr();if(e&&e.manifest&&e.manifest.version===2)return{manifest:e.manifest,source:"embedded"};if(!Ai)try{let n=await fetch(`${i}/manifest.json`,{cache:"default"});if(n.ok){let s=await n.json();if(s.version!==2)throw new Error(`Expected Light Surface manifest version 2, got ${String(s.version)}`);return{manifest:s,source:"network"}}Ai=!0}catch{Ai=!0}await Pc(`${i}/manifest.js`);let t=Pr();if(t&&t.manifest&&t.manifest.version===2)return{manifest:t.manifest,source:"embedded"};throw new Error(`Failed to load Light Surface v2 manifest from ${i}`)}async function Lc(i,e,t){let n=Pr(),s=n?Ir(n,t.greenFile):null,r=n?Ir(n,t.deltaNFile):null;if((!s||!r)&&!Ai)try{let[a,o]=await Promise.all([s?Promise.resolve(null):fetch(`${i}/${t.greenFile}`,{cache:"default"}),r?Promise.resolve(null):fetch(`${i}/${t.deltaNFile}`,{cache:"default"})]);a&&a.ok?s=await a.arrayBuffer():a&&!a.ok&&(Ai=!0),o&&o.ok?r=await o.arrayBuffer():o&&!o.ok&&(Ai=!0)}catch{Ai=!0}if(!s||!r){await Pc(`${i}/scenario-${e}.js`);let a=Pr();a&&(s||(s=Ir(a,t.greenFile)),r||(r=Ir(a,t.deltaNFile)))}if(!s||!r)throw new Error(`Failed to resolve binary payloads for scenario ${t.id}`);return{greenBuf:s,dnBuf:r}}var Ko=class{constructor(e="assets/light-surface/baked"){this.manifest=null;this.manifestPromise=null;this.blankBasis=null;this.source=null;this.scenarioCache=new Map;this.inFlight=new Map;this.baseUrl=e.replace(/\/+$/,"")}getSource(){return this.source}getManifest(){return this.manifest}async loadManifest(){if(this.manifest)return this.manifest;if(this.manifestPromise)return this.manifestPromise;this.manifestPromise=(async()=>{let{manifest:e,source:t}=await sd(this.baseUrl);return this.manifest=e,this.source=t,e})();try{return await this.manifestPromise}catch(e){throw this.manifestPromise=null,e}}getBlankBasis(e){if(this.blankBasis)return this.blankBasis;let t=e??this.manifest?.physics;if(!t)throw new Error("Cannot compute blank-slab basis before manifest is loaded");return this.blankBasis=Lr(t),this.blankBasis}getCachedScenario(e){let t=this.manifest;if(!t||t.scenarios.length===0)return;let n=t.scenarios.length,s=(e%n+n)%n;return this.scenarioCache.get(s)}async loadScenario(e){let t=await this.loadManifest(),n=t.scenarios.length;if(n===0)throw new Error("Light Surface manifest contains no scenarios");let s=(e%n+n)%n,r=this.scenarioCache.get(s);if(r)return r;let a=this.inFlight.get(s);if(a)return a;let o=t.scenarios[s],{nx:l,nz:c}=t.physics,h=(async()=>{let{greenBuf:d,dnBuf:f}=await Lc(this.baseUrl,s,o),{greenRe:p,greenIm:g,greenHalfRaw:v}=Rc(d,l,c,o.greenFile),m=Ic(f,o,l,c),u={meta:o,nx:l,nz:c,greenRe:p,greenIm:g,greenHalfRaw:v,deltaNNorm:m};return this.scenarioCache.set(s,u),u})();this.inFlight.set(s,h);try{return await h}finally{this.inFlight.delete(s)}}async preloadAll(){let e=await this.loadManifest();return Promise.all(e.scenarios.map((t,n)=>this.loadScenario(n)))}};async function Jo(i="assets/light-surface/baked"){return new Ko(i).loadManifest()}async function jo(i,e,t="assets/light-surface/baked"){let n=t.replace(/\/+$/,""),s=i.scenarios.length,r=(e%s+s)%s,a=i.scenarios[r],{nx:o,nz:l}=i.physics,{greenBuf:c,dnBuf:h}=await Lc(n,r,a),{greenRe:d,greenIm:f,greenHalfRaw:p}=Rc(c,o,l,a.greenFile),g=Ic(h,a,o,l);return{meta:a,nx:o,nz:l,greenRe:d,greenIm:f,greenHalfRaw:p,deltaNNorm:g}}function Ur(i,e){let t=i*e,n=new Array(8),s=new Array(8);for(let r=0;r<8;r++)n[r]=new Float64Array(8),s[r]=new Float64Array(8);return{nx:i,nz:e,t0Rgba:new Float32Array(t*4),t1Rgba:new Float32Array(t*4),coherentPowers:new Float64Array(8),incoherentPowers:new Float64Array(8),digitalRefPowers:new Float64Array(8),softmaxProbs:new Float64Array(8),phasorsRe:n,phasorsIm:s,iRow:new Float64Array(i),jxRow:new Float64Array(i),vRow:new Float64Array(i)}}function Ci(i,e,t){return i<e?e:i>t?t:i}function Qo(i,e,t,n,s,r,a,o){let l=i.nx,c=i.nz,h=l*c,d=o&&o.nx===l&&o.nz===c?o:Ur(l,c),f=Ci(a,0,1),p=f>=.5,g=p?i.greenRe:e.greenRe,v=p?i.greenIm:e.greenIm,m=i.deltaNNorm,{t0Rgba:u,t1Rgba:b,coherentPowers:_,incoherentPowers:x,digitalRefPowers:R,softmaxProbs:C,phasorsRe:w,phasorsIm:P,iRow:S,jxRow:y,vRow:I}=d,O=new Float64Array(8),F=[],N=[],z=[],U=0;for(let W=0;W<8;W++){let oe=Ci(r[W]??0,0,1),fe=s[W]??0,be=oe*fe;O[W]=be,oe>.05&&U++,Math.abs(be)>1e-8&&W<g.length&&W<v.length&&(F.push(be),N.push(g[W]),z.push(v[W]))}let G=F.length;if(G===0)u.fill(0);else if(G===1){let W=F[0],oe=N[0],fe=z[0];for(let be=0;be<h;be++){let Ye=W*oe[be],Xe=W*fe[be],_e=Ye*Ye+Xe*Xe,Ve=be<<2;u[Ve]=Ye,u[Ve+1]=Xe,u[Ve+2]=_e,u[Ve+3]=Math.sqrt(_e)}}else if(G===8){let W=F[0],oe=N[0],fe=z[0],be=F[1],Ye=N[1],Xe=z[1],_e=F[2],Ve=N[2],st=z[2],yt=F[3],_t=N[3],St=z[3],Yt=F[4],vn=N[4],xn=z[4],Tn=F[5],ri=N[5],Xn=z[5],ai=F[6],tn=N[6],qn=z[6],Ei=F[7],Zi=N[7],Ki=z[7];for(let bt=0;bt<h;bt++){let Dn=W*oe[bt],E=W*fe[bt],X=Dn*Dn+E*E,K=be*Ye[bt],j=be*Xe[bt],q=K*K+j*j,ge=_e*Ve[bt],Re=_e*st[bt],De=ge*ge+Re*Re,Be=yt*_t[bt],qe=yt*St[bt],$e=Be*Be+qe*qe,Ae=Yt*vn[bt],je=Yt*xn[bt],ot=Ae*Ae+je*je,pt=Tn*ri[bt],V=Tn*Xn[bt],$=pt*pt+V*V,J=ai*tn[bt],Ie=ai*qn[bt],me=J*J+Ie*Ie,Ne=Ei*Zi[bt],Qe=Ei*Ki[bt],ut=Ne*Ne+Qe*Qe,Pt=bt<<2;u[Pt]=Dn+K+ge+Be+Ae+pt+J+Ne,u[Pt+1]=E+j+Re+qe+je+V+Ie+Qe,u[Pt+2]=X+q+De+$e+ot+$+me+ut,u[Pt+3]=Math.sqrt(X)+Math.sqrt(q)+Math.sqrt(De)+Math.sqrt($e)+Math.sqrt(ot)+Math.sqrt($)+Math.sqrt(me)+Math.sqrt(ut)}}else{let W=F[0],oe=N[0],fe=z[0];for(let be=0;be<h;be++){let Ye=W*oe[be],Xe=W*fe[be],_e=Ye*Ye+Xe*Xe,Ve=be<<2;u[Ve]=Ye,u[Ve+1]=Xe,u[Ve+2]=_e,u[Ve+3]=Math.sqrt(_e)}for(let be=1;be<G;be++){let Ye=F[be],Xe=N[be],_e=z[be];for(let Ve=0;Ve<h;Ve++){let st=Ye*Xe[Ve],yt=Ye*_e[Ve],_t=st*st+yt*yt,St=Ve<<2;u[St]+=st,u[St+1]+=yt,u[St+2]+=_t,u[St+3]+=Math.sqrt(_t)}}}let D=2/l,A=1/Math.max(1,c-1),ue=t.kDiff/D,de=2*ue,Te=.5*D,Y=.5/D,Z=1/D,he=1/(t.deltaPsi>1e-12?t.deltaPsi:t.modeSigma*Math.sqrt(Math.PI)/6),He=.001*Math.max(n.refs.iRef,1e-9),ye=0,Ge=0;for(let W=0;W<c;W++){let oe=W*l,fe=oe<<2;for(let _e=0;_e<l;_e++){let Ve=fe+(_e<<2),st=u[Ve],yt=u[Ve+1];S[_e]=st*st+yt*yt}{let _e=u[fe],Ve=u[fe+1],st=u[fe+4],yt=u[fe+5];y[0]=de*(_e*(yt-Ve)-Ve*(st-_e))}for(let _e=1;_e<l-1;_e++){let Ve=fe+(_e<<2),st=u[Ve],yt=u[Ve+1],_t=u[Ve+4]-u[Ve-4],St=u[Ve+5]-u[Ve-3];y[_e]=ue*(st*St-yt*_t)}{let _e=fe+(l-1<<2),Ve=u[_e],st=u[_e+1],yt=u[_e-4],_t=u[_e-3];y[l-1]=de*(Ve*(st-_t)-st*(Ve-yt))}let be=l>1?y[1]:y[0];W===0?ye=0:ye-=.5*A*(be+Ge),Ge=be;for(let _e=0;_e<l;_e++)I[_e]=y[_e]/(S[_e]+He);let Ye=l>1?Te*(S[0]+S[1]):0,Xe=ye-Ye;for(let _e=0;_e<l;_e++){_e>0&&(Xe+=Te*(S[_e-1]+S[_e]));let Ve;_e===0?Ve=-(I[1]-I[0])*Z:_e===l-1?Ve=-(I[l-1]-I[l-2])*Z:Ve=-(I[_e+1]-I[_e-1])*Y;let st=fe+(_e<<2);b[st]=Xe*he,b[st+1]=I[_e],b[st+2]=Ve,b[st+3]=f*m[oe+_e]}}let Oe=(c-1)*l*4,We=0,L=0;for(let W=0;W<l;W++){let oe=Oe+(W<<2),fe=u[oe],be=u[oe+1],Ye=fe*fe+be*be,Xe=u[oe+2];We+=Math.abs(Ye-Xe),L+=Xe}let it=L>1e-12?We/L:0,ne=p?n.opticalMatrixRe:n.blankMatrixRe,ce=p?n.opticalMatrixIm:n.blankMatrixIm,Q=n.weightMatrix;for(let W=0;W<8;W++){let oe=ne[W],fe=ce[W],be=Q[W],Ye=w[W],Xe=P[W],_e=0,Ve=0,st=0,yt=0;for(let _t=0;_t<8;_t++){let St=O[_t],Yt=St*(oe[_t]??0),vn=St*(fe[_t]??0);Ye[_t]=Yt,Xe[_t]=vn,_e+=Yt,Ve+=vn,st+=Yt*Yt+vn*vn,yt+=St*(be[_t]??0)}_[W]=_e*_e+Ve*Ve,x[W]=st,R[W]=yt*yt}let ve=0;for(let W=1;W<8;W++)_[W]>_[ve]&&(ve=W);let se=ve===0?1:0,T=-1/0,M=!1;for(let W=0;W<8;W++){if(W===ve)continue;let oe=x[W],fe=_[W];if(oe<=1e-12)continue;let be=fe/oe;if(be<.85){M=!0;let Xe=Math.max(0,oe-fe)/(be+.08);Xe>T&&(T=Xe,se=W)}}if(!M){let W=1/0;for(let oe=0;oe<8;oe++)oe!==ve&&_[oe]<W&&(W=_[oe],se=oe)}let B=_[ve]/Math.max(x[ve],1e-9),ee=Math.max(n.refs.pRef,1e-9),ae=4,te=-1/0;for(let W=0;W<8;W++){let oe=_[W]/ee*ae;oe>te&&(te=oe)}let Ue=0;for(let W=0;W<8;W++){let oe=Math.exp(_[W]/ee*ae-te);C[W]=oe,Ue+=oe}let xe=Ue>1e-18?1/Ue:1/8;for(let W=0;W<8;W++)C[W]*=xe;let Ce=0,Ze=0,pe=0;for(let W=0;W<8;W++){let oe=_[W],fe=R[W];Ce+=oe*fe,Ze+=oe*oe,pe+=fe*fe}let Me=Math.sqrt(Ze*pe),ze=Me>1e-18?Ci(Ce/Me,0,1):0,ke=t.channelX[ve]??0,Fe=1.5*t.modeSigma,nt=Ci(ke-Fe,-1,1),Ke=Ci(ke+Fe,-1,1),ht=W=>{let oe=Ci((W+1)/D-.5,0,l-1),fe=Math.floor(oe),be=Math.min(l-1,fe+1),Ye=oe-fe,Xe=b[Oe+(fe<<2)],_e=b[Oe+(be<<2)];return Xe+(_e-Xe)*Ye},k=ht(nt),Se=ht(Ke),ie=k<=Se?[k,Se]:[Se,k];return{nx:l,nz:c,t0Rgba:u,t1Rgba:b,coherentPowers:_,incoherentPowers:x,digitalRefPowers:R,softmaxProbs:C,phasorsRe:w,phasorsIm:P,activeSlitCount:U,winnerIndex:ve,cancelledIndex:se,winnerCoherentGain:B,relocatedFractionM:it,cosineVsDigital:ze,winnerCatchmentPsi:ie}}function Dr(i,e=24){let{nx:t,nz:n,t0Rgba:s,t1Rgba:r,winnerCatchmentPsi:a}=i,o=Math.max(1,Math.round(e)),l=r[0],h=r[t-1<<2]-l;if(h<=1e-6||t<2||n<2)return[];let d=1/t,f=1/(n-1),p=a[0],g=a[1],v=new Float64Array(o),m=new Array(o);for(let u=0;u<o;u++){let b=l+(u+.5)/o*h;v[u]=b,m[u]={psiNorm:b,inWinnerCatchment:b>=p&&b<=g,u:new Float32Array(n),v:new Float32Array(n),intensity:new Float32Array(n),kappa:new Float32Array(n)}}for(let u=0;u<n;u++){let b=u*f,_=u*t*4,x=0;for(let R=0;R<o;R++){let C=v[R],w=m[R];w.v[u]=b;let P=r[_],S=r[_+(t-1<<2)];if(C<=P){w.u[u]=.5*d,w.intensity[u]=0,w.kappa[u]=r[_+2];continue}if(C>=S){w.u[u]=(t-.5)*d,w.intensity[u]=0,w.kappa[u]=r[_+(t-1<<2)+2];continue}for(;x<t-2&&r[_+(x+1<<2)]<C;)x++;let y=_+(x<<2),I=y+4,O=r[y],N=r[I]-O,z=N>1e-12?Ci((C-O)/N,0,1):0;w.u[u]=(x+z+.5)*d;let U=s[y]*s[y]+s[y+1]*s[y+1],G=s[I]*s[I]+s[I+1]*s[I+1];w.intensity[u]=U+(G-U)*z;let D=r[y+2],A=r[I+2];w.kappa[u]=D+(A-D)*z}}return m}var lh=0,Bl=1,ch=2;var Ol=1,hh=2,zn=3,fn=0,Qt=1,Nt=2,ii=0,Di=1,Sn=2,Hl=3,kl=4,uh=5,mi=100,dh=101,fh=102,ph=103,mh=104,gh=200,vh=201,xh=202,yh=203,da=204,fa=205,_h=206,Mh=207,Sh=208,bh=209,Eh=210,Th=211,wh=212,Ah=213,Ch=214,qa=0,$a=1,Ya=2,Fi=3,Za=4,Ka=5,Ja=6,ja=7,zl=0,Rh=1,Ih=2,Ln=0,Ph=1,Lh=2,Uh=3,Dh=4,Fh=5,Nh=6,Bh=7;var Vl=300,zi=301,Vi=302,Qa=303,eo=304,_r=306,pa=1e3,In=1001,ma=1002,kt=1003,Oh=1004;var Mr=1005;var Ft=1006,to=1007;var yi=1008;var Vn=1009,Gl=1010,Wl=1011,Rs=1012,no=1013,_i=1014,gn=1015,bn=1016,io=1017,so=1018,Is=1020,Xl=35902,ql=1021,$l=1022,on=1023,Yl=1024,Zl=1025,gs=1026,Ps=1027,Kl=1028,ro=1029,Jl=1030,ao=1031;var oo=1033,Sr=33776,br=33777,Er=33778,Tr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,vo=37809,xo=37810,yo=37811,_o=37812,Mo=37813,So=37814,bo=37815,Eo=37816,To=37817,wo=37818,Ao=37819,Co=37820,Ro=37821,wr=36492,Io=36494,Po=36495,jl=36283,Lo=36284,Uo=36285,Do=36286;var $s=2300,ga=2301,ha=2302,Al=2400,Cl=2401,Rl=2402;var Hh=3200,kh=3201;var zh=0,Vh=1,si="",Wt="srgb",Ni="srgb-linear",Ys="linear",mt="srgb";var Ui=7680;var Il=519,Gh=512,Wh=513,Xh=514,Ql=515,qh=516,$h=517,Yh=518,Zh=519,va=35044,Gi=35048;var ec="300 es",On=2e3,Zs=2001;var ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,xa=180/Math.PI;function jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function el(i,e,t){return(1-t)*i+t*e}function Nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],b=s[1],_=s[4],x=s[7],R=s[2],C=s[5],w=s[8];return r[0]=a*v+o*b+l*R,r[3]=a*m+o*_+l*C,r[6]=a*u+o*x+l*w,r[1]=c*v+h*b+d*R,r[4]=c*m+h*_+d*C,r[7]=c*u+h*x+d*w,r[2]=f*v+p*b+g*R,r[5]=f*m+p*_+g*C,r[8]=f*u+p*x+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Je;function tc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kh(){let i=Ks("canvas");return i.style.display="block",i}var Uc={};function Ar(i){i in Uc||(Uc[i]=!0,console.warn(i))}function Jh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function jh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Ys:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:Ys,toXYZ:Dc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Dc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var ct=ad();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=Ks("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},od=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,Jt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=Ft,a=yi,o=on,l=Vn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=jn(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pa:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pa:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Vl;Jt.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,R=(u+1)/2,C=(h+f)/4,w=(d+v)/4,P=(g+m)/4;return _>x&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=w/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=w/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-o,u=l*f+c*p+h*g+d*v,b=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let R=Math.sqrt(_),C=Math.atan2(R,u*b);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}let x=o*b;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,d=d*m+v*x,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new H,Nc=new ti,gi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Nr.subVectors(this.max,Ns),Qi.subVectors(e.a,Ns),es.subVectors(e.b,Ns),ts.subVectors(e.c,Ns),ci.subVectors(es,Qi),hi.subVectors(ts,es),Ri.subVectors(Qi,ts);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ri.y,Ri.x,0];return!sl(t,Qi,es,ts,Nr)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Qi,es,ts,Nr))?!1:(Br.crossVectors(ci,hi),t=[Br.x,Br.y,Br.z],sl(t,Qi,es,ts,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new H,new H,new H,new H,new H,new H,new H,new H],An=new H,Fr=new gi,Qi=new H,es=new H,ts=new H,ci=new H,hi=new H,Ri=new H,Ns=new H,Nr=new H,Br=new H,Ii=new H;function sl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cd=new gi,Bs=new H,rl=new H,Bi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(rl)),this.expandByPoint(Bs.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new H,al=new H,Or=new H,ui=new H,ol=new H,Hr=new H,ll=new H,xs=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=ui.dot(this.direction),l=-ui.dot(Or),c=ui.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(al).addScaledVector(Or,f),p}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){ol.subVectors(t,e),Hr.subVectors(n,e),ll.crossVectors(ol,Hr);let a=this.direction.dot(ll),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,e);let l=o*this.direction.dot(Hr.crossVectors(ui,Hr));if(l<0)return null;let c=o*this.direction.dot(ol.cross(ui));if(c<0||l+c>a)return null;let h=-o*ui.dot(ll);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,ud)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),di.crossVectors(n,un),di.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),di.crossVectors(n,un)),di.normalize(),kr.crossVectors(un,di),s[0]=di.x,s[4]=kr.x,s[8]=un.x,s[1]=di.y,s[5]=kr.y,s[9]=un.y,s[2]=di.z,s[6]=kr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],b=n[3],_=n[7],x=n[11],R=n[15],C=s[0],w=s[4],P=s[8],S=s[12],y=s[1],I=s[5],O=s[9],F=s[13],N=s[2],z=s[6],U=s[10],G=s[14],D=s[3],A=s[7],re=s[11],ue=s[15];return r[0]=a*C+o*y+l*N+c*D,r[4]=a*w+o*I+l*z+c*A,r[8]=a*P+o*O+l*U+c*re,r[12]=a*S+o*F+l*G+c*ue,r[1]=h*C+d*y+f*N+p*D,r[5]=h*w+d*I+f*z+p*A,r[9]=h*P+d*O+f*U+p*re,r[13]=h*S+d*F+f*G+p*ue,r[2]=g*C+v*y+m*N+u*D,r[6]=g*w+v*I+m*z+u*A,r[10]=g*P+v*O+m*U+u*re,r[14]=g*S+v*F+m*G+u*ue,r[3]=b*C+_*y+x*N+R*D,r[7]=b*w+_*I+x*z+R*A,r[11]=b*P+_*O+x*U+R*re,r[15]=b*S+_*F+x*G+R*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],b=d*m*c-v*f*c+v*l*p-o*m*p-d*l*u+o*f*u,_=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,x=h*v*c-g*d*c+g*o*p-a*v*p-h*o*u+a*d*u,R=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,C=t*b+n*_+s*x+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=b*w,e[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*w,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*u+n*l*u)*w,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*w,e[4]=_*w,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*w,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*w,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*w,e[8]=x*w,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*u-t*d*u)*w,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*w,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*w,e[12]=R*w,e[13]=(h*v*s-g*d*s+g*n*f-t*v*f-h*n*m+t*d*m)*w,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*w,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,m=a*d,u=o*d,b=l*c,_=l*h,x=l*d,R=n.x,C=n.y,w=n.z;return s[0]=(1-(v+u))*R,s[1]=(p+x)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(p-x)*C,s[5]=(1-(f+u))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(g+_)*w,s[9]=(m-b)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/a,d=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===On)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===On)g=(a+r)*d,v=-2*d;else if(o===Zs)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new H,Cn=new Et,hd=new H(0,0,0),ud=new H(1,1,1),di=new H,kr=new H,un=new H,Bc=new Et,Oc=new ti,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,Hc=new H,is=new ti,Zn=new Et,zr=new H,Os=new H,fd=new H,pd=new ti,kc=new H(1,0,0),zc=new H(0,1,0),Vc=new H(0,0,1),Gc={type:"added"},md={type:"removed"},ss={type:"childadded",child:null},cl={type:"childremoved",child:null},rn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new kn,n=new ti,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Je}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Os,zr,this.up):Zn.lookAt(zr,Os,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Zn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new H(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new H,Kn=new H,hl=new H,Jn=new H,rs=new H,as=new H,Wc=new H,ul=new H,dl=new H,fl=new H,pl=new wt,ml=new wt,gl=new wt,Bn=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Kn.subVectors(n,t),hl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Kn),l=Rn.dot(hl),c=Kn.dot(Kn),h=Kn.dot(hl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Kn.subVectors(e,t),Rn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),ul.subVectors(e,n);let l=rs.dot(ul),c=as.dot(ul);if(l<=0&&c<=0)return t.copy(n);dl.subVectors(e,s);let h=rs.dot(dl),d=as.dot(dl);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(rs,a);fl.subVectors(e,r);let p=rs.dot(fl),g=as.dot(fl);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(as,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Wc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Wc,o);let u=1/(m+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=rd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vl(a,r,e+1/3),this.g=vl(a,r,e),this.b=vl(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ct.fromWorkingColorSpace(Gt.copy(this),e),Math.round(rt(Gt.r*255,0,255))*65536+Math.round(rt(Gt.g*255,0,255))*256+Math.round(rt(Gt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Wt){ct.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Vr);let n=el(fi.h,Vr.h,t),s=el(fi.s,Vr.s,t),r=el(fi.l,Vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new tt;tt.NAMES=eu;var gd=0,ni=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Di,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},It=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new H,Gr=new Ee,vd=0,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==va&&(e.usage=this.usage),e}};var js=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},xd=0,yn=new Et,xl=new rn,os=new H,dn=new gi,Hs=new gi,Dt=new H,vt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tc(e)?Qs:js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(dn.min,Hs.min),dn.expandByPoint(Dt),Dt.addVectors(dn.max,Hs.max),dn.expandByPoint(Dt)):(dn.expandByPoint(Hs.min),dn.expandByPoint(Hs.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Dt.add(os)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new H,l[P]=new H;let c=new H,h=new H,d=new H,f=new Ee,p=new Ee,g=new Ee,v=new H,m=new H;function u(P,S,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(v),o[S].add(v),o[y].add(v),l[P].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,S=b.length;P<S;++P){let y=b[P],I=y.start,O=y.count;for(let F=I,N=I+O;F<N;F+=3)u(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new H,x=new H,R=new H,C=new H;function w(P){R.fromBufferAttribute(s,P),C.copy(R);let S=o[P];_.copy(S),_.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(C,S);let I=x.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,I)}for(let P=0,S=b.length;P<S;++P){let y=b[P],I=y.start,O=y.count;for(let F=I,N=I+O;F<N;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new at(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new Et,Pi=new xs,Wr=new Bi,qc=new H,Xr=new H,qr=new H,$r=new H,yl=new H,Yr=new H,$c=new H,Zr=new H,lt=class extends rn{constructor(e=new vt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(yl.fromBufferAttribute(d,e),a?Yr.addScaledVector(yl,h):Yr.addScaledVector(yl.sub(t),h))}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Wr,qc)===null||Pi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,R=_;x<R;x+=3){let C=o.getX(x),w=o.getX(x+1),P=o.getX(x+2);s=Kr(this,u,e,n,c,h,d,C,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=Kr(this,a,e,n,c,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,R=_;x<R;x+=3){let C=x,w=x+1,P=x+2;s=Kr(this,u,e,n,c,h,d,C,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=m,_=m+1,x=m+2;s=Kr(this,a,e,n,c,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function yd(i,e,t,n,s,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===fn,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function Kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xr),i.getVertexPosition(l,qr),i.getVertexPosition(c,$r);let h=yd(i,e,t,n,Xr,qr,$r,$c);if(h){let d=new H;Bn.getBarycoord($c,Xr,qr,$r,d),s&&(h.uv=Bn.getInterpolatedAttribute(s,o,l,c,d,new Ee)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,o,l,c,d,new Ee)),a&&(h.normal=Bn.getInterpolatedAttribute(a,o,l,c,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};Bn.getNormal(Xr,qr,$r,f.normal),h.face=f,h.barycoord=d}return h}var jt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2));function g(v,m,u,b,_,x,R,C,w,P,S){let y=x/w,I=R/P,O=x/2,F=R/2,N=C/2,z=w+1,U=P+1,G=0,D=0,A=new H;for(let re=0;re<U;re++){let ue=re*I-F;for(let de=0;de<z;de++){let Te=de*y-O;A[v]=Te*b,A[m]=ue*_,A[u]=N,c.push(A.x,A.y,A.z),A[v]=0,A[m]=0,A[u]=C>0?1:-1,h.push(A.x,A.y,A.z),d.push(de/w),d.push(1-re/P),G+=1}}for(let re=0;re<P;re++)for(let ue=0;ue<w;ue++){let de=f+ue+z*re,Te=f+ue+z*(re+1),Y=f+(ue+1)+z*(re+1),Z=f+(ue+1)+z*re;l.push(de,Te,Z),l.push(Te,Y,Z),D+=6}o.addGroup(p,D,S),p+=D,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function _d(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var tu={clone:Wi,merge:qt},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=_d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},er=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new H,Yc=new Ee,Zc=new Ee,Xt=class extends er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Zc),t.subVectors(Zc,Yc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,Sa=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new Xt(ls,cs,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ls,cs,e,t);a.layers=this.layers,this.add(a);let o=new Xt(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new Xt(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new Xt(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tr=class extends Jt{constructor(e=[],t=zi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ft}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ii});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=Ft),new Sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ht=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ir=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=va,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new H,sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ms=class extends ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hs,ks=new H,us=new H,ds=new H,fs=new Ee,zs=new Ee,nu=new Et,Jr=new H,Vs=new H,jr=new H,Kc=new Ee,_l=new Ee,Jc=new Ee,rr=class extends rn{constructor(e=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new sr(n,3,0,!1)),hs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=hs,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qr(Jr.set(-.5,-.5,0),ds,a,us,s,r),Qr(Vs.set(.5,-.5,0),ds,a,us,s,r),Qr(jr.set(.5,.5,0),ds,a,us,s,r),Kc.set(0,0),_l.set(1,0),Jc.set(1,1);let o=e.ray.intersectTriangle(Jr,Vs,jr,!1,ks);if(o===null&&(Qr(Vs.set(-.5,.5,0),ds,a,us,s,r),_l.set(0,1),o=e.ray.intersectTriangle(Jr,jr,Vs,!1,ks),o===null))return;let l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),uv:Bn.getInterpolation(ks,Jr,Vs,jr,Kc,_l,Jc,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(i,e,t,n,s,r){fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zs.x=r*fs.x-s*fs.y,zs.y=s*fs.x+r*fs.y):zs.copy(fs),i.copy(e),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(nu)}var ar=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,h=kt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ml=new H,Ed=new H,Td=new Je,Fn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Td.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Bi,ea=new H,or=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],b=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+a,f+h,m+g,x+b).normalize(),n[3].setComponents(l-a,f-h,m-g,x-b).normalize(),n[4].setComponents(l-o,f-d,m-v,x-_).normalize(),t===On)n[5].setComponents(l+o,f+d,m+v,x+_).normalize();else if(t===Zs)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _n=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ta=new H,wa=new H,jc=new Et,Gs=new xs,ta=new Bi,Sl=new H,Qc=new H,Pn=class extends rn{constructor(e=new vt,t=new _n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ta.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(wa);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;jc.copy(s).invert(),Gs.copy(e.ray).applyMatrix4(jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=h.getX(v),b=h.getX(v+1),_=na(this,e,Gs,l,u,b,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),u=na(this,e,Gs,l,v,m,g-1);u&&t.push(u)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=na(this,e,Gs,l,v,v+1,v);u&&t.push(u)}if(this.isLineLoop){let v=na(this,e,Gs,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function na(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),wa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ta,wa,Sl,Qc)>n)return;Sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sl);if(!(c<e.near||c>e.far))return{distance:c,point:Qc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var eh=new H,th=new H,Mn=class extends Pn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)eh.fromBufferAttribute(t,s),th.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eh.distanceTo(th);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ss=class extends Pn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var bs=class extends Jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class extends Jt{constructor(e,t,n=_i,s,r,a,o=kt,l=kt,c,h=gs){if(h!==gs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Et;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends Es{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ia=new H,bl=new ic,El=new ic,Tl=new ic,Ca=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),El.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),Tl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),El.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Tl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(bl.calc(l),El.calc(l),Tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function wd(i,e){let t=1-i;return t*t*e}function Ad(i,e){return 2*(1-i)*i*e}function Cd(i,e){return i*i*e}function Xs(i,e,t,n){return wd(i,e)+Ad(i,t)+Cd(i,n)}function Rd(i,e){let t=1-i;return t*t*t*e}function Id(i,e){let t=1-i;return 3*t*t*i*e}function Pd(i,e){return 3*(1-i)*i*i*e}function Ld(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Rd(i,e)+Id(i,t)+Pd(i,n)+Ld(i,s)}var cr=class extends pn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends pn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y),qs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hr=class extends pn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends pn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends pn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends pn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(nh(o,l.x,c.x,h.x,d.x),nh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ca,CubicBezierCurve:cr,CubicBezierCurve3:Ra,EllipseCurve:Es,LineCurve:hr,LineCurve3:Ia,QuadraticBezierCurve:ur,QuadraticBezierCurve3:Pa,SplineCurve:dr}),La=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}},fr=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hr(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ur(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new cr(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new dr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Es(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ts=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,v=[],m=n/2,u=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function b(){let x=new H,R=new H,C=0,w=(t-e)/n;for(let P=0;P<=r;P++){let S=[],y=P/r,I=y*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,N=F*l+o,z=Math.sin(N),U=Math.cos(N);R.x=I*z,R.y=-y*n+m,R.z=I*U,d.push(R.x,R.y,R.z),x.set(z,w,U).normalize(),f.push(x.x,x.y,x.z),p.push(F,1-y),S.push(g++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let y=v[S][P],I=v[S+1][P],O=v[S+1][P+1],F=v[S][P+1];(e>0||S!==0)&&(h.push(y,I,F),C+=3),(t>0||S!==r-1)&&(h.push(I,O,F),C+=3)}c.addGroup(u,C,0),u+=C}function _(x){let R=g,C=new Ee,w=new H,P=0,S=x===!0?e:t,y=x===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let N=O/s*l+o,z=Math.cos(N),U=Math.sin(N);w.x=S*U,w.y=m*y,w.z=S*z,d.push(w.x,w.y,w.z),f.push(0,y,0),C.x=z*.5+.5,C.y=U*.5*y+.5,p.push(C.x,C.y),g++}for(let O=0;O<s;O++){let F=R+O,N=I+O;x===!0?h.push(N,N+1,F):h.push(N+1,N,F),P+=3}c.addGroup(u,P,x===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=new H,ra=new H,wl=new H,aa=new Bn,Oi=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ua*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:m,c:u}=aa;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),u.fromBufferAttribute(o,c[2]),aa.getNormal(wl),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let _=(b+1)%3,x=d[b],R=d[_],C=aa[h[b]],w=aa[h[_]],P=`${x}_${R}`,S=`${R}_${x}`;S in f&&f[S]?(wl.dot(f[S].normal)<=r&&(p.push(C.x,C.y,C.z),p.push(w.x,w.y,w.z)),f[S]=null):P in f||(f[P]={index0:c[b],index1:c[_],normal:wl.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];sa.fromBufferAttribute(o,v),ra.fromBufferAttribute(o,m),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new At(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ws=class extends fr{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fr().fromJSON(s))}return this}};function Ud(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=iu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Od(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return pr(r,a,t,o,l,c,0),a}function iu(i,e,t,n,s){let r;if(s===Zd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ih(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ih(a/n|0,i[a],i[a+1],r);return r&&As(r,r.next)&&(gr(r),r=r.next),r}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||Tt(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Fd(i,n,s,r):Dd(i)){e.push(l.i,i.i,c.i),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Nd(Hi(i),e),pr(i,e,t,n,s,r,2)):a===2&&Bd(i,e,t,n,s,r):pr(Hi(i),e,t,n,s,r,1);break}}}function Dd(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Ws(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),u=Ll(p,g,e,t,n),b=Ll(v,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=u&&x&&x.z<=b;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ws(o,h,l,d,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ws(o,h,l,d,c,f,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=u;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ws(o,h,l,d,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ws(o,h,l,d,c,f,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Nd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&ru(n,t,t.next,s)&&mr(n,s)&&mr(s,n)&&(e.push(n.i,t.i,s.i),gr(t),gr(t.next),t=i=s),t=t.next}while(t!==i);return Hi(t)}function Bd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qd(a,o)){let l=au(a,o);a=Hi(a,a.next),l=Hi(l,l.next),pr(a,e,t,n,s,r,0),pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Od(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=iu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xd(c))}s.sort(Hd);for(let r=0;r<s.length;r++)t=kd(s[r],t);return t}function Hd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function kd(i,e){let t=zd(i,e);if(!t)return e;let n=au(t,i);return Hi(n,n.next),Hi(t,t.next)}function zd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&su(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);mr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Vd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Vd(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Gd(i,e,t,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function su(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&su(i,e,t,n,s,r,a,o)}function qd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$d(i,e)&&(mr(i,e)&&mr(e,i)&&Yd(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||As(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function ru(i,e,t,n){let s=la(Tt(i,e,t)),r=la(Tt(i,e,n)),a=la(Tt(t,n,i)),o=la(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&oa(i,t,e)||r===0&&oa(i,n,e)||a===0&&oa(t,i,n)||o===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function $d(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Yd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function au(i,e){let t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ih(i,e,t,n){let s=Ul(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(e,t,n=2){return Ud(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sh(e),rh(n,e);let a=e.length;t.forEach(sh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,rh(n,t[l]);let o=Dl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vr=class i extends vt{constructor(e=new ws([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Kd,_,x=!1,R,C,w,P;u&&(_=u.getSpacedPoints(h),x=!0,f=!1,R=u.computeFrenetFrames(h,!1),C=new H,w=new H,P=new H),f||(m=0,p=0,g=0,v=0);let S=o.extractPoints(c),y=S.shape,I=S.holes;if(!ms.isClockWise(y)){y=y.reverse();for(let ne=0,ce=I.length;ne<ce;ne++){let Q=I[ne];ms.isClockWise(Q)&&(I[ne]=Q.reverse())}}function F(ne){let Q=10000000000000001e-36,ve=ne[0];for(let se=1;se<=ne.length;se++){let T=se%ne.length,M=ne[T],B=M.x-ve.x,ee=M.y-ve.y,ae=B*B+ee*ee,te=Math.max(Math.abs(M.x),Math.abs(M.y),Math.abs(ve.x),Math.abs(ve.y)),Ue=Q*te*te;if(ae<=Ue){ne.splice(T,1),se--;continue}ve=M}}F(y),I.forEach(F);let N=I.length,z=y;for(let ne=0;ne<N;ne++){let ce=I[ne];y=y.concat(ce)}function U(ne,ce,Q){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ce,Q)}let G=y.length;function D(ne,ce,Q){let ve,se,T,M=ne.x-ce.x,B=ne.y-ce.y,ee=Q.x-ne.x,ae=Q.y-ne.y,te=M*M+B*B,Ue=M*ae-B*ee;if(Math.abs(Ue)>Number.EPSILON){let xe=Math.sqrt(te),Ce=Math.sqrt(ee*ee+ae*ae),Ze=ce.x-B/xe,pe=ce.y+M/xe,Me=Q.x-ae/Ce,ze=Q.y+ee/Ce,ke=((Me-Ze)*ae-(ze-pe)*ee)/(M*ae-B*ee);ve=Ze+M*ke-ne.x,se=pe+B*ke-ne.y;let Fe=ve*ve+se*se;if(Fe<=2)return new Ee(ve,se);T=Math.sqrt(Fe/2)}else{let xe=!1;M>Number.EPSILON?ee>Number.EPSILON&&(xe=!0):M<-Number.EPSILON?ee<-Number.EPSILON&&(xe=!0):Math.sign(B)===Math.sign(ae)&&(xe=!0),xe?(ve=-B,se=M,T=Math.sqrt(te)):(ve=M,se=B,T=Math.sqrt(te/2))}return new Ee(ve/T,se/T)}let A=[];for(let ne=0,ce=z.length,Q=ce-1,ve=ne+1;ne<ce;ne++,Q++,ve++)Q===ce&&(Q=0),ve===ce&&(ve=0),A[ne]=D(z[ne],z[Q],z[ve]);let re=[],ue,de=A.concat();for(let ne=0,ce=N;ne<ce;ne++){let Q=I[ne];ue=[];for(let ve=0,se=Q.length,T=se-1,M=ve+1;ve<se;ve++,T++,M++)T===se&&(T=0),M===se&&(M=0),ue[ve]=D(Q[ve],Q[T],Q[M]);re.push(ue),de=de.concat(ue)}let Te=[],Y=[];for(let ne=0;ne<m;ne++){let ce=ne/m,Q=p*Math.cos(ce*Math.PI/2),ve=g*Math.sin(ce*Math.PI/2)+v;for(let se=0,T=z.length;se<T;se++){let M=U(z[se],A[se],ve);Ge(M.x,M.y,-Q),ce==0&&Te.push(M)}for(let se=0,T=N;se<T;se++){let M=I[se];ue=re[se];let B=[];for(let ee=0,ae=M.length;ee<ae;ee++){let te=U(M[ee],ue[ee],ve);Ge(te.x,te.y,-Q),ce==0&&B.push(te)}ce==0&&Y.push(B)}}let Z=ms.triangulateShape(Te,Y),le=Z.length,he=g+v;for(let ne=0;ne<G;ne++){let ce=f?U(y[ne],de[ne],he):y[ne];x?(w.copy(R.normals[0]).multiplyScalar(ce.x),C.copy(R.binormals[0]).multiplyScalar(ce.y),P.copy(_[0]).add(w).add(C),Ge(P.x,P.y,P.z)):Ge(ce.x,ce.y,0)}for(let ne=1;ne<=h;ne++)for(let ce=0;ce<G;ce++){let Q=f?U(y[ce],de[ce],he):y[ce];x?(w.copy(R.normals[ne]).multiplyScalar(Q.x),C.copy(R.binormals[ne]).multiplyScalar(Q.y),P.copy(_[ne]).add(w).add(C),Ge(P.x,P.y,P.z)):Ge(Q.x,Q.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){let ce=ne/m,Q=p*Math.cos(ce*Math.PI/2),ve=g*Math.sin(ce*Math.PI/2)+v;for(let se=0,T=z.length;se<T;se++){let M=U(z[se],A[se],ve);Ge(M.x,M.y,d+Q)}for(let se=0,T=I.length;se<T;se++){let M=I[se];ue=re[se];for(let B=0,ee=M.length;B<ee;B++){let ae=U(M[B],ue[B],ve);x?Ge(ae.x,ae.y+_[h-1].y,_[h-1].x+Q):Ge(ae.x,ae.y,d+Q)}}}we(),He();function we(){let ne=s.length/3;if(f){let ce=0,Q=G*ce;for(let ve=0;ve<le;ve++){let se=Z[ve];Oe(se[2]+Q,se[1]+Q,se[0]+Q)}ce=h+m*2,Q=G*ce;for(let ve=0;ve<le;ve++){let se=Z[ve];Oe(se[0]+Q,se[1]+Q,se[2]+Q)}}else{for(let ce=0;ce<le;ce++){let Q=Z[ce];Oe(Q[2],Q[1],Q[0])}for(let ce=0;ce<le;ce++){let Q=Z[ce];Oe(Q[0]+G*h,Q[1]+G*h,Q[2]+G*h)}}n.addGroup(ne,s.length/3-ne,0)}function He(){let ne=s.length/3,ce=0;ye(z,ce),ce+=z.length;for(let Q=0,ve=I.length;Q<ve;Q++){let se=I[Q];ye(se,ce),ce+=se.length}n.addGroup(ne,s.length/3-ne,1)}function ye(ne,ce){let Q=ne.length;for(;--Q>=0;){let ve=Q,se=Q-1;se<0&&(se=ne.length-1);for(let T=0,M=h+m*2;T<M;T++){let B=G*T,ee=G*(T+1),ae=ce+ve+B,te=ce+se+B,Ue=ce+se+ee,xe=ce+ve+ee;We(ae,te,Ue,xe)}}}function Ge(ne,ce,Q){l.push(ne),l.push(ce),l.push(Q)}function Oe(ne,ce,Q){L(ne),L(ce),L(Q);let ve=s.length/3,se=b.generateTopUV(n,s,ve-3,ve-2,ve-1);it(se[0]),it(se[1]),it(se[2])}function We(ne,ce,Q,ve){L(ne),L(ce),L(ve),L(ce),L(Q),L(ve);let se=s.length/3,T=b.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);it(T[0]),it(T[1]),it(T[3]),it(T[1]),it(T[2]),it(T[3])}function L(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function it(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,e.options)}},Kd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-d),new Ee(f,1-g),new Ee(v,1-u)]:[new Ee(o,1-l),new Ee(h,1-d),new Ee(p,1-g),new Ee(m,1-u)]}};function Jd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var an=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let b=u*f-a;for(let _=0;_<c;_++){let x=_*d-r;g.push(x,-b,0),v.push(0,0,1),m.push(_/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let _=b+c*u,x=b+c*(u+1),R=b+1+c*(u+1),C=b+1+c*u;p.push(_,x,C),p.push(x,R,C)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cs=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,f=new H,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let b=[],_=u/n,x=0;u===0&&a===0?x=.5/t:u===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let C=R/t;d.x=-e*Math.cos(s+C*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(s+C*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(C+x,1-_),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let _=h[u][b+1],x=h[u][b],R=h[u+1][b],C=h[u+1][b+1];(u!==0||a>0)&&p.push(_,x,C),(u!==n-1||l<Math.PI)&&p.push(x,R,C)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=e,o=2*t-n;break;case Rl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cl:a=e,l=2*n-t;break;case Rl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,u=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let R=0;R!==o;++R)r[R]=u*a[h+R]+b*a[c+R]+_*a[l+R]+x*a[d+R];return r}},Na=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Ba=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&jd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ga;var vi=class extends mn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=$s;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="color";var Ha=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var ka=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends mn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=$s;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="vector";var Va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},ou=new Va,Ga=class{constructor(e){this.manager=e!==void 0?e:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xa=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var sc="\\[\\]\\.:\\/",Qd=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",ef="[^"+sc.replace("\\.","")+"]",tf=/((?:WC+[\/:])*)/.source.replace("WC",rc),nf=/(WCOD+)?/.source.replace("WCOD",ef),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),af=new RegExp("^"+tf+nf+sf+rf+"$"),of=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qd,"")}static parseTrackName(e){let t=af.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Fl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var ah=new Et,yr=class{constructor(e,t,n=0,s=1/0){this.ray=new xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(oh),n}};function oh(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],e,t,!0)}}function ac(i,e,t,n){let s=lf(n);switch(t){case ql:return i*e;case Yl:return i*e;case Zl:return i*e*2;case Kl:return i*e/s.components*s.byteLength;case ro:return i*e/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case ao:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case oo:return i*e*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:case uo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case ho:return Math.max(i,8)*Math.max(e,8)/2;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wr:case Io:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lf(i){switch(i){case Vn:case Gl:return{byteLength:1,components:1};case Rs:case Wl:case bn:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case _i:case no:case gn:return{byteLength:4,components:1};case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function Pu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var uf=`#ifdef USE_ALPHAHASH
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
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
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
}`,Vm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:xf,batching_pars_vertex:yf,batching_vertex:_f,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:If,color_pars_fragment:Pf,color_pars_vertex:Lf,color_vertex:Uf,common:Df,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Nf,displacementmap_pars_vertex:Bf,displacementmap_vertex:Of,emissivemap_fragment:Hf,emissivemap_pars_fragment:kf,colorspace_fragment:zf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:$f,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:Jf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:xp,map_particle_fragment:yp,map_particle_pars_fragment:_p,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Ip,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Bp,opaque_fragment:Op,packing:Hp,premultiplied_alpha_fragment:kp,project_vertex:zp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:$p,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:ym,equirect_vert:_m,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:wm,meshlambert_frag:Am,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Im,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Um,meshphysical_vert:Dm,meshphysical_frag:Fm,meshtoon_vert:Nm,meshtoon_frag:Bm,points_vert:Om,points_frag:Hm,shadow_vert:km,shadow_frag:zm,sprite_vert:Vm,sprite_frag:Gm},Pe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gn={basic:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:qt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:qt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:qt([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:qt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:qt([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:qt([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:qt([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:qt([Pe.lights,Pe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Gn.physical={uniforms:qt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Fo={r:0,b:0,g:0},Xi=new kn,Wm=new Et;function Xm(i,e,t,n,s,r,a){let o=new tt(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,R=g(_);R===null?u(o,l):R&&R.isColor&&(u(R,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let R=g(x);R&&(R.isCubeTexture||R.mapping===_r)?(h===void 0&&(h=new lt(new jt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Wi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(x.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Xi)),h.material.toneMapped=ct.getTransfer(R.colorSpace)!==mt,(d!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new lt(new an(2,2),new xt({name:"BackgroundMaterial",uniforms:Wi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(R.colorSpace)!==mt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=R,f=R.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,x){_.getRGB(Fo,nc(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(o,l)},render:v,addToRenderList:m,dispose:b}}function qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,I,O,F,N){let z=!1,U=d(F,O,I);r!==U&&(r=U,c(r.object)),z=p(y,F,O,N),z&&g(y,F,O,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(y,I,O,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,I,O){let F=O.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let z=N[I.id];z===void 0&&(z={},N[I.id]=z);let U=z[F];return U===void 0&&(U=f(l()),z[F]=U),U}function f(y){let I=[],O=[],F=[];for(let N=0;N<t;N++)I[N]=0,O[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,I,O,F){let N=r.attributes,z=I.attributes,U=0,G=O.getAttributes();for(let D in G)if(G[D].location>=0){let re=N[D],ue=z[D];if(ue===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),re===void 0||re.attribute!==ue||ue&&re.data!==ue.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(y,I,O,F){let N={},z=I.attributes,U=0,G=O.getAttributes();for(let D in G)if(G[D].location>=0){let re=z[D];re===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let ue={};ue.attribute=re,re&&re.data&&(ue.data=re.data),N[D]=ue,U++}r.attributes=N,r.attributesNum=U,r.index=F}function v(){let y=r.newAttributes;for(let I=0,O=y.length;I<O;I++)y[I]=0}function m(y){u(y,0)}function u(y,I){let O=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;O[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),N[y]!==I&&(i.vertexAttribDivisor(y,I),N[y]=I)}function b(){let y=r.newAttributes,I=r.enabledAttributes;for(let O=0,F=I.length;O<F;O++)I[O]!==y[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function _(y,I,O,F,N,z,U){U===!0?i.vertexAttribIPointer(y,I,O,N,z):i.vertexAttribPointer(y,I,O,F,N,z)}function x(y,I,O,F){v();let N=F.attributes,z=O.getAttributes(),U=I.defaultAttributeValues;for(let G in z){let D=z[G];if(D.location>=0){let A=N[G];if(A===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(A=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(A=y.instanceColor)),A!==void 0){let re=A.normalized,ue=A.itemSize,de=e.get(A);if(de===void 0)continue;let Te=de.buffer,Y=de.type,Z=de.bytesPerElement,le=Y===i.INT||Y===i.UNSIGNED_INT||A.gpuType===no;if(A.isInterleavedBufferAttribute){let he=A.data,we=he.stride,He=A.offset;if(he.isInstancedInterleavedBuffer){for(let ye=0;ye<D.locationSize;ye++)u(D.location+ye,he.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ye=0;ye<D.locationSize;ye++)m(D.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ye=0;ye<D.locationSize;ye++)_(D.location+ye,ue/D.locationSize,Y,re,we*Z,(He+ue/D.locationSize*ye)*Z,le)}else{if(A.isInstancedBufferAttribute){for(let he=0;he<D.locationSize;he++)u(D.location+he,A.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let he=0;he<D.locationSize;he++)m(D.location+he);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let he=0;he<D.locationSize;he++)_(D.location+he,ue/D.locationSize,Y,re,ue*Z,ue/D.locationSize*he*Z,le)}}else if(U!==void 0){let re=U[G];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(D.location,re);break;case 3:i.vertexAttrib3fv(D.location,re);break;case 4:i.vertexAttrib4fv(D.location,re);break;default:i.vertexAttrib1fv(D.location,re)}}}}b()}function R(){P();for(let y in n){let I=n[y];for(let O in I){let F=I[O];for(let N in F)h(F[N].object),delete F[N];delete I[O]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let O in I){let F=I[O];for(let N in F)h(F[N].object),delete F[N];delete I[O]}delete n[y.id]}function w(y){for(let I in n){let O=n[I];if(O[y.id]===void 0)continue;let F=O[y.id];for(let N in F)h(F[N].object),delete F[N];delete O[y.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function $m(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==on&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let P=w===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==gn&&!P)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:C}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,_=b*4,x=u.clippingState||null;l.value=x,x=h(g,f,_,p);for(let R=0;R!==_;++R)x[R]=t[R];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=p+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Km(i){let e=new WeakMap;function t(a,o){return o===Qa?a.mapping=zi:o===eo&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Qa||o===eo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ba(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Us=4,lu=[.125,.215,.35,.446,.526,.582],Yi=20,oc=new Wa,cu=new tt,lc=null,cc=0,hc=0,uc=!1,$i=(1+Math.sqrt(5))/2,Ls=1/$i,hu=[new H(-$i,Ls,0),new H($i,Ls,0),new H(-Ls,0,$i),new H(Ls,0,$i),new H(0,$i,-Ls),new H(0,$i,Ls),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Jm=new H,Oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jm}=r;lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,hc),this._renderer.xr.enabled=uc,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:bn,format:on,colorSpace:Ni,depthBuffer:!1},s=uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=Qm(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,s,r){let l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(cu),d.toneMapping=Ln,d.autoClear=!1;let g=new It({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),v=new lt(new jt,g),m=!1,u=e.background;u?u.isColor&&(g.color.copy(u),e.background=null,m=!0):(g.color.copy(cu),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let x=this._cubeSize;No(s,_*x,b>2?x:0,x,x),d.setRenderTarget(s),m&&d.render(v,l),d.render(e,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zi||e.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;No(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hu[(s-r-1)%hu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new lt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let u=[],b=0;for(let w=0;w<Yi;++w){let P=w/v,S=Math.exp(-P*P/2);u.push(S),w===0?b+=S:w<m&&(b+=2*S)}for(let w=0;w<u.length;w++)u[w]=u[w]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[s],R=3*x*(s>_-Us?s-_+Us:0),C=4*(this._cubeSize-x);No(t,R,C,3*x,2*x),l.setRenderTarget(t),l.render(d,oc)}};function jm(i){let e=[],t=[],n=[],s=i,r=i-Us+1+lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Us?l=lu[a-i+Us-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,b=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let C=0;C<p;C++){let w=C%3*2/3-1,P=C>2?0:-1,S=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];b.set(S,v*g*C),_.set(f,m*g*C);let y=[C,C,C,C,C,C];x.set(y,u*g*C)}let R=new vt;R.setAttribute("position",new at(b,v)),R.setAttribute("uv",new at(_,m)),R.setAttribute("faceIndex",new at(x,u)),e.push(R),s>Us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uu(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qm(i,e,t){let n=new Float32Array(Yi),s=new H(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function du(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function fu(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function eg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Qa||l===eo,h=l===zi||l===Vi;if(c||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Oo(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Oo(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ng(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let _=0,x=b.length;_<x;_+=3){let R=b[_+0],C=b[_+1],w=b[_+2];f.push(R,C,C,w,w,R)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let R=_+0,C=_+1,w=_+2;f.push(R,C,C,w,w,R)}}else return;let m=new(tc(f)?Qs:js)(f,1);m.version=v;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ig(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let b=0;b<g;b++)u+=p[b]*v[b];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*R*4*d),w=new Js(C,x,R,d);w.type=gn,w.needsUpdate=!0;let P=_*4;for(let y=0;y<d;y++){let I=m[y],O=u[y],F=b[y],N=x*R*4*y;for(let z=0;z<I.count;z++){let U=z*P;p===!0&&(s.fromBufferAttribute(I,z),C[N+U+0]=s.x,C[N+U+1]=s.y,C[N+U+2]=s.z,C[N+U+3]=0),g===!0&&(s.fromBufferAttribute(O,z),C[N+U+4]=s.x,C[N+U+5]=s.y,C[N+U+6]=s.z,C[N+U+7]=0),v===!0&&(s.fromBufferAttribute(F,z),C[N+U+8]=s.x,C[N+U+9]=s.y,C[N+U+10]=s.z,C[N+U+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Ee(x,R)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ag(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Lu=new Jt,pu=new lr(1,1),Uu=new Js,Du=new Ma,Fu=new tr,mu=[],gu=[],vu=new Float32Array(16),xu=new Float32Array(9),yu=new Float32Array(4);function Fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),Ut(t,n)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Ut(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Ut(t,n)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pu.compareFunction=Ql,r=pu):r=Lu,t.setTexture2D(e||r,s)}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Du,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fu,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uu,s)}function wg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return yg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){let t=Fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Rg(i,e){let t=Fs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ig(i,e){let t=Fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){let t=Fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lg(i,e){let t=Fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ug(i,e){let t=Fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Ng(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function Og(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function kg(i,e){i.uniform3uiv(this.addr,e)}function zg(i,e){i.uniform4uiv(this.addr,e)}function Vg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Lu,r[a])}function Gg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Du,r[a])}function Wg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fu,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uu,r[a])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Ug;case 5124:case 35670:return Dg;case 35667:case 35671:return Fg;case 35668:case 35672:return Ng;case 35669:case 35673:return Bg;case 5125:return Og;case 36294:return Hg;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function _u(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_u(t,c===void 0?new fc(o,i,e):new pc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new mc(o),_u(t,d)),t=d}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$g(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yg=37297,Zg=0;function Kg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Su=new Je;function Jg(i){ct._getMatrix(Su,ct.workingColorSpace,i);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ys:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Kg(i.getShaderSource(e),a)}else return s}function jg(i,e){let t=Jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qg(i,e){let t;switch(e){case Ph:t="Linear";break;case Lh:t="Reinhard";break;case Uh:t="Cineon";break;case Dh:t="ACESFilmic";break;case Nh:t="AgX";break;case Bh:t="Neutral";break;case Fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new H;function e0(){ct.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function n0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cr(i){return i!==""}function Eu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(s0,a0)}var r0=new Map;function a0(i,e){let t=et[e];if(t===void 0){let n=r0.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gc(t)}var o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(o0,l0)}function l0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function c0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function h0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Vi:e="ENVMAP_TYPE_CUBE";break;case _r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function d0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zl:e="ENVMAP_BLENDING_MULTIPLY";break;case Rh:e="ENVMAP_BLENDING_MIX";break;case Ih:e="ENVMAP_BLENDING_ADD";break}return e}function f0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function p0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c0(t),c=h0(t),h=u0(t),d=d0(t),f=f0(t),p=t0(t),g=n0(r),v=s.createProgram(),m,u,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),u.length>0&&(u+=`
`)):(m=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),u=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?et.tonemapping_pars_fragment:"",t.toneMapping!==Ln?Qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),e0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=gc(a),a=Eu(a,t),a=Tu(a,t),o=gc(o),o=Eu(o,t),o=Tu(o,t),a=wu(a),o=wu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=b+m+a,x=b+u+o,R=Mu(s,s.VERTEX_SHADER,_),C=Mu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(C).trim(),z=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,C);else{let G=bu(s,R,"vertex"),D=bu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+G+`
`+D)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||N==="")&&(U=!1);U&&(I.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:N,prefix:u}})}s.deleteShader(R),s.deleteShader(C),P=new Ds(s,v),S=i0(s,v)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Yg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}var m0=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xc(e),t.set(e,n)),n}},xc=class{constructor(e){this.id=m0++,this.code=e,this.usedTimes=0}};function g0(i,e,t,n,s,r,a){let o=new ys,l=new vc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,I,O,F){let N=O.fog,z=F.geometry,U=S.isMeshStandardMaterial?O.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),D=G&&G.mapping===_r?G.image.height:null,A=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ue=re!==void 0?re.length:0,de=0;z.morphAttributes.position!==void 0&&(de=1),z.morphAttributes.normal!==void 0&&(de=2),z.morphAttributes.color!==void 0&&(de=3);let Te,Y,Z,le;if(A){let _e=Gn[A];Te=_e.vertexShader,Y=_e.fragmentShader}else Te=S.vertexShader,Y=S.fragmentShader,l.update(S),Z=l.getVertexShaderID(S),le=l.getFragmentShaderID(S);let he=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,ye=F.isBatchedMesh===!0,Ge=!!S.map,Oe=!!S.matcap,We=!!G,L=!!S.aoMap,it=!!S.lightMap,ne=!!S.bumpMap,ce=!!S.normalMap,Q=!!S.displacementMap,ve=!!S.emissiveMap,se=!!S.metalnessMap,T=!!S.roughnessMap,M=S.anisotropy>0,B=S.clearcoat>0,ee=S.dispersion>0,ae=S.iridescence>0,te=S.sheen>0,Ue=S.transmission>0,xe=M&&!!S.anisotropyMap,Ce=B&&!!S.clearcoatMap,Ze=B&&!!S.clearcoatNormalMap,pe=B&&!!S.clearcoatRoughnessMap,Me=ae&&!!S.iridescenceMap,ze=ae&&!!S.iridescenceThicknessMap,ke=te&&!!S.sheenColorMap,Fe=te&&!!S.sheenRoughnessMap,nt=!!S.specularMap,Ke=!!S.specularColorMap,ht=!!S.specularIntensityMap,k=Ue&&!!S.transmissionMap,Se=Ue&&!!S.thicknessMap,ie=!!S.gradientMap,W=!!S.alphaMap,oe=S.alphaTest>0,fe=!!S.alphaHash,be=!!S.extensions,Ye=Ln;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let Xe={shaderID:A,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:Y,defines:S.defines,customVertexShaderID:Z,customFragmentShaderID:le,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ye,batchingColor:ye&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ni,alphaToCoverage:!!S.alphaToCoverage,map:Ge,matcap:Oe,envMap:We,envMapMode:We&&G.mapping,envMapCubeUVHeight:D,aoMap:L,lightMap:it,bumpMap:ne,normalMap:ce,displacementMap:f&&Q,emissiveMap:ve,normalMapObjectSpace:ce&&S.normalMapType===Vh,normalMapTangentSpace:ce&&S.normalMapType===zh,metalnessMap:se,roughnessMap:T,anisotropy:M,anisotropyMap:xe,clearcoat:B,clearcoatMap:Ce,clearcoatNormalMap:Ze,clearcoatRoughnessMap:pe,dispersion:ee,iridescence:ae,iridescenceMap:Me,iridescenceThicknessMap:ze,sheen:te,sheenColorMap:ke,sheenRoughnessMap:Fe,specularMap:nt,specularColorMap:Ke,specularIntensityMap:ht,transmission:Ue,transmissionMap:k,thicknessMap:Se,gradientMap:ie,opaque:S.transparent===!1&&S.blending===Di&&S.alphaToCoverage===!1,alphaMap:W,alphaTest:oe,alphaHash:fe,combine:S.combine,mapUv:Ge&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:it&&v(S.lightMap.channel),bumpMapUv:ne&&v(S.bumpMap.channel),normalMapUv:ce&&v(S.normalMap.channel),displacementMapUv:Q&&v(S.displacementMap.channel),emissiveMapUv:ve&&v(S.emissiveMap.channel),metalnessMapUv:se&&v(S.metalnessMap.channel),roughnessMapUv:T&&v(S.roughnessMap.channel),anisotropyMapUv:xe&&v(S.anisotropyMap.channel),clearcoatMapUv:Ce&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(S.sheenRoughnessMap.channel),specularMapUv:nt&&v(S.specularMap.channel),specularColorMapUv:Ke&&v(S.specularColorMap.channel),specularIntensityMapUv:ht&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:Se&&v(S.thicknessMap.channel),alphaMapUv:W&&v(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ce||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Ge||W),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:de,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Ge&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Nt,flipSided:S.side===Qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function u(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let y=g[S.type],I;if(y){let O=Gn[y];I=tu.clone(O.uniforms)}else I=S.uniforms;return I}function R(S,y){let I;for(let O=0,F=h.length;O<F;O++){let N=h[O];if(N.cacheKey===y){I=N,++I.usedTimes;break}}return I===void 0&&(I=new p0(i,y,S,r),h.push(I)),I}function C(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:C,releaseShaderCache:w,programs:h,dispose:P}}function v0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,g,v,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),e++,u}function o(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||x0),n.length>1&&n.sort(f||Cu),s.length>1&&s.sort(f||Cu)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function y0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new tt};break;case"SpotLight":t={position:new H,direction:new H,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function M0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var S0=0;function b0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E0(i){let e=new _0,t=M0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Et,a=new Et;function o(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,b=0,_=0,x=0,R=0,C=0,w=0;c.sort(b0);for(let S=0,y=c.length;S<y;S++){let I=c[S],O=I.color,F=I.intensity,N=I.distance,z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*F,d+=O.g*F,f+=O.b*F;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],F);w++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,D=t.get(I);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=U,p++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(O).multiplyScalar(F),U.distance=N,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[v]=U;let G=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,G.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=G.matrix,I.castShadow){let D=t.get(I);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=z,x++}v++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(O).multiplyScalar(F),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=U,m++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let G=I.shadow,D=t.get(I);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=U,g++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(F),U.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[u]=U,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==b||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=b,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=w,n.version=S0++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let _=c[u];if(_.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new E0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function T0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w0=`void main() {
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
}`;function C0(i,e,t){let n=new or,s=new Ee,r=new Ee,a=new wt,o=new Ua({depthPacking:kh}),l=new Da,c={},h=t.maxTextureSize,d={[fn]:Qt,[Qt]:fn,[Nt]:Nt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:w0,fragmentShader:A0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let u=this.type;this.render=function(C,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ii),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=u!==zn&&this.type===zn,N=u===zn&&this.type!==zn;for(let z=0,U=C.length;z<U;z++){let G=C[z],D=G.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let A=D.getFrameExtents();if(s.multiply(A),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/A.x),s.x=r.x*A.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/A.y),s.y=r.y*A.y,D.mapSize.y=r.y)),D.map===null||F===!0||N===!0){let ue=this.type!==zn?{minFilter:kt,magFilter:kt}:{};D.map!==null&&D.map.dispose(),D.map=new Hn(s.x,s.y,ue),D.map.texture.name=G.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let re=D.getViewportCount();for(let ue=0;ue<re;ue++){let de=D.getViewport(ue);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),O.viewport(a),D.updateMatrices(G,ue),n=D.getFrustum(),x(w,P,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===zn&&b(D,P),D.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,I)};function b(C,w){let P=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Hn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(w,null,P,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(w,null,P,p,v,null)}function _(C,w,P,S){let y=null,I=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let O=y.uuid,F=w.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let z=N[F];z===void 0&&(z=y.clone(),N[F]=z,w.addEventListener("dispose",R)),y=z}if(y.visible=w.visible,y.wireframe=w.wireframe,S===zn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=i.properties.get(y);O.light=P}return y}function x(C,w,P,S,y){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===zn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let F=e.update(C),N=C.material;if(Array.isArray(N)){let z=F.groups;for(let U=0,G=z.length;U<G;U++){let D=z[U],A=N[D.materialIndex];if(A&&A.visible){let re=_(C,A,S,y);C.onBeforeShadow(i,C,w,P,F,re,D),i.renderBufferDirect(P,null,F,re,C,D),C.onAfterShadow(i,C,w,P,F,re,D)}}}else if(N.visible){let z=_(C,N,S,y);C.onBeforeShadow(i,C,w,P,F,z,null),i.renderBufferDirect(P,null,F,z,C,null),C.onAfterShadow(i,C,w,P,F,z,null)}}let O=C.children;for(let F=0,N=O.length;F<N;F++)x(O[F],w,P,S,y)}function R(C){C.target.removeEventListener("dispose",R);for(let P in c){let S=c[P],y=C.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var R0={[qa]:$a,[Ya]:Ja,[Za]:ja,[Fi]:Ka,[$a]:qa,[Ja]:Ya,[ja]:Za,[Ka]:Fi};function I0(i,e){function t(){let k=!1,Se=new wt,ie=null,W=new wt(0,0,0,0);return{setMask:function(oe){ie!==oe&&!k&&(i.colorMask(oe,oe,oe,oe),ie=oe)},setLocked:function(oe){k=oe},setClear:function(oe,fe,be,Ye,Xe){Xe===!0&&(oe*=Ye,fe*=Ye,be*=Ye),Se.set(oe,fe,be,Ye),W.equals(Se)===!1&&(i.clearColor(oe,fe,be,Ye),W.copy(Se))},reset:function(){k=!1,ie=null,W.set(-1,0,0,0)}}}function n(){let k=!1,Se=!1,ie=null,W=null,oe=null;return{setReversed:function(fe){if(Se!==fe){let be=e.get("EXT_clip_control");fe?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Se=fe;let Ye=oe;oe=null,this.setClear(Ye)}},getReversed:function(){return Se},setTest:function(fe){fe?he(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(fe){ie!==fe&&!k&&(i.depthMask(fe),ie=fe)},setFunc:function(fe){if(Se&&(fe=R0[fe]),W!==fe){switch(fe){case qa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=fe}},setLocked:function(fe){k=fe},setClear:function(fe){oe!==fe&&(Se&&(fe=1-fe),i.clearDepth(fe),oe=fe)},reset:function(){k=!1,ie=null,W=null,oe=null,Se=!1}}}function s(){let k=!1,Se=null,ie=null,W=null,oe=null,fe=null,be=null,Ye=null,Xe=null;return{setTest:function(_e){k||(_e?he(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(_e){Se!==_e&&!k&&(i.stencilMask(_e),Se=_e)},setFunc:function(_e,Ve,st){(ie!==_e||W!==Ve||oe!==st)&&(i.stencilFunc(_e,Ve,st),ie=_e,W=Ve,oe=st)},setOp:function(_e,Ve,st){(fe!==_e||be!==Ve||Ye!==st)&&(i.stencilOp(_e,Ve,st),fe=_e,be=Ve,Ye=st)},setLocked:function(_e){k=_e},setClear:function(_e){Xe!==_e&&(i.clearStencil(_e),Xe=_e)},reset:function(){k=!1,Se=null,ie=null,W=null,oe=null,fe=null,be=null,Ye=null,Xe=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,_=null,x=null,R=null,C=null,w=new tt(0,0,0),P=0,S=!1,y=null,I=null,O=null,F=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=G>=2);let A=null,re={},ue=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Te=new wt().fromArray(ue),Y=new wt().fromArray(de);function Z(k,Se,ie,W){let oe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(k,fe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<ie;be++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(Se+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return fe}let le={};le[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Fi),ne(!1),ce(Bl),he(i.CULL_FACE),L(ii);function he(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function we(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function He(k,Se){return d[k]!==Se?(i.bindFramebuffer(k,Se),d[k]=Se,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Se),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function ye(k,Se){let ie=p,W=!1;if(k){ie=f.get(Se),ie===void 0&&(ie=[],f.set(Se,ie));let oe=k.textures;if(ie.length!==oe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,be=oe.length;fe<be;fe++)ie[fe]=i.COLOR_ATTACHMENT0+fe;ie.length=oe.length,W=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,W=!0);W&&i.drawBuffers(ie)}function Ge(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Oe={[mi]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[fh]:i.FUNC_REVERSE_SUBTRACT};Oe[ph]=i.MIN,Oe[mh]=i.MAX;let We={[gh]:i.ZERO,[vh]:i.ONE,[xh]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function L(k,Se,ie,W,oe,fe,be,Ye,Xe,_e){if(k===ii){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),k!==uh){if(k!==m||_e!==S){if((u!==mi||x!==mi)&&(i.blendEquation(i.FUNC_ADD),u=mi,x=mi),_e)switch(k){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,_=null,R=null,C=null,w.set(0,0,0),P=0,m=k,S=_e}return}oe=oe||Se,fe=fe||ie,be=be||W,(Se!==u||oe!==x)&&(i.blendEquationSeparate(Oe[Se],Oe[oe]),u=Se,x=oe),(ie!==b||W!==_||fe!==R||be!==C)&&(i.blendFuncSeparate(We[ie],We[W],We[fe],We[be]),b=ie,_=W,R=fe,C=be),(Ye.equals(w)===!1||Xe!==P)&&(i.blendColor(Ye.r,Ye.g,Ye.b,Xe),w.copy(Ye),P=Xe),m=k,S=!1}function it(k,Se){k.side===Nt?we(i.CULL_FACE):he(i.CULL_FACE);let ie=k.side===Qt;Se&&(ie=!ie),ne(ie),k.blending===Di&&k.transparent===!1?L(ii):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let W=k.stencilWrite;o.setTest(W),W&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function ce(k){k!==lh?(he(i.CULL_FACE),k!==I&&(k===Bl?i.cullFace(i.BACK):k===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),I=k}function Q(k){k!==O&&(U&&i.lineWidth(k),O=k)}function ve(k,Se,ie){k?(he(i.POLYGON_OFFSET_FILL),(F!==Se||N!==ie)&&(i.polygonOffset(Se,ie),F=Se,N=ie)):we(i.POLYGON_OFFSET_FILL)}function se(k){k?he(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function T(k){k===void 0&&(k=i.TEXTURE0+z-1),A!==k&&(i.activeTexture(k),A=k)}function M(k,Se,ie){ie===void 0&&(A===null?ie=i.TEXTURE0+z-1:ie=A);let W=re[ie];W===void 0&&(W={type:void 0,texture:void 0},re[ie]=W),(W.type!==k||W.texture!==Se)&&(A!==ie&&(i.activeTexture(ie),A=ie),i.bindTexture(k,Se||le[k]),W.type=k,W.texture=Se)}function B(){let k=re[A];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(k){Te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Te.copy(k))}function Fe(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function nt(k,Se){let ie=c.get(Se);ie===void 0&&(ie=new WeakMap,c.set(Se,ie));let W=ie.get(k);W===void 0&&(W=i.getUniformBlockIndex(Se,k.name),ie.set(k,W))}function Ke(k,Se){let W=c.get(Se).get(k);l.get(Se)!==W&&(i.uniformBlockBinding(Se,W,k.__bindingPointIndex),l.set(Se,W))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},A=null,re={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,_=null,x=null,R=null,C=null,w=new tt(0,0,0),P=0,S=!1,y=null,I=null,O=null,F=null,N=null,Te.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:He,drawBuffers:ye,useProgram:Ge,setBlending:L,setMaterial:it,setFlipSided:ne,setCullFace:ce,setLineWidth:Q,setPolygonOffset:ve,setScissorTest:se,activeTexture:T,bindTexture:M,unbindTexture:B,compressedTexImage2D:ee,compressedTexImage3D:ae,texImage2D:Me,texImage3D:ze,updateUBOMapping:nt,uniformBlockBinding:Ke,texStorage2D:Ze,texStorage3D:pe,texSubImage2D:te,texSubImage3D:Ue,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ce,scissor:ke,viewport:Fe,reset:ht}}function P0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):Ks("canvas")}function v(T,M,B){let ee=1,ae=se(T);if((ae.width>B||ae.height>B)&&(ee=B/Math.max(ae.width,ae.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let te=Math.floor(ee*ae.width),Ue=Math.floor(ee*ae.height);d===void 0&&(d=g(te,Ue));let xe=M?g(te,Ue):d;return xe.width=te,xe.height=Ue,xe.getContext("2d").drawImage(T,0,0,te,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+te+"x"+Ue+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,M,B,ee,ae=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te=M;if(M===i.RED&&(B===i.FLOAT&&(te=i.R32F),B===i.HALF_FLOAT&&(te=i.R16F),B===i.UNSIGNED_BYTE&&(te=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.R8UI),B===i.UNSIGNED_SHORT&&(te=i.R16UI),B===i.UNSIGNED_INT&&(te=i.R32UI),B===i.BYTE&&(te=i.R8I),B===i.SHORT&&(te=i.R16I),B===i.INT&&(te=i.R32I)),M===i.RG&&(B===i.FLOAT&&(te=i.RG32F),B===i.HALF_FLOAT&&(te=i.RG16F),B===i.UNSIGNED_BYTE&&(te=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.RG8UI),B===i.UNSIGNED_SHORT&&(te=i.RG16UI),B===i.UNSIGNED_INT&&(te=i.RG32UI),B===i.BYTE&&(te=i.RG8I),B===i.SHORT&&(te=i.RG16I),B===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.RGB8UI),B===i.UNSIGNED_SHORT&&(te=i.RGB16UI),B===i.UNSIGNED_INT&&(te=i.RGB32UI),B===i.BYTE&&(te=i.RGB8I),B===i.SHORT&&(te=i.RGB16I),B===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),B===i.UNSIGNED_INT&&(te=i.RGBA32UI),B===i.BYTE&&(te=i.RGBA8I),B===i.SHORT&&(te=i.RGBA16I),B===i.INT&&(te=i.RGBA32I)),M===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),M===i.RGBA){let Ue=ae?Ys:ct.getTransfer(ee);B===i.FLOAT&&(te=i.RGBA32F),B===i.HALF_FLOAT&&(te=i.RGBA16F),B===i.UNSIGNED_BYTE&&(te=Ue===mt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(T,M){let B;return T?M===null||M===_i||M===Is?B=i.DEPTH24_STENCIL8:M===gn?B=i.DEPTH32F_STENCIL8:M===Rs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_i||M===Is?B=i.DEPTH_COMPONENT24:M===gn?B=i.DEPTH_COMPONENT32F:M===Rs&&(B=i.DEPTH_COMPONENT16),B}function R(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==kt&&T.minFilter!==Ft?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){let M=T.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&h.delete(M)}function w(T){let M=T.target;M.removeEventListener("dispose",w),y(M)}function P(T){let M=n.get(T);if(M.__webglInit===void 0)return;let B=T.source,ee=f.get(B);if(ee){let ae=ee[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(T),Object.keys(ee).length===0&&f.delete(B)}n.remove(T)}function S(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let B=T.source,ee=f.get(B);delete ee[M.__cacheKey],a.memory.textures--}function y(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ae=0;ae<M.__webglFramebuffer[ee].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ee][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=T.textures;for(let ee=0,ae=B.length;ee<ae;ee++){let te=n.get(B[ee]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(B[ee])}n.remove(T)}let I=0;function O(){I=0}function F(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function N(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function z(T,M){let B=n.get(T);if(T.isVideoTexture&&Q(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){let ee=T.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,T,M);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function U(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Y(B,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function G(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Y(B,T,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function D(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Z(B,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let A={[pa]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},re={[kt]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ue={[Gh]:i.NEVER,[Zh]:i.ALWAYS,[Wh]:i.LESS,[Ql]:i.LEQUAL,[Xh]:i.EQUAL,[Yh]:i.GEQUAL,[qh]:i.GREATER,[$h]:i.NOTEQUAL};function de(T,M){if(M.type===gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ft||M.magFilter===to||M.magFilter===Mr||M.magFilter===yi||M.minFilter===Ft||M.minFilter===to||M.minFilter===Mr||M.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,A[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,A[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,A[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,re[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kt||M.minFilter!==Mr&&M.minFilter!==yi||M.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Te(T,M){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",C));let ee=M.source,ae=f.get(ee);ae===void 0&&(ae={},f.set(ee,ae));let te=N(M);if(te!==T.__cacheKey){ae[te]===void 0&&(ae[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ae[te].usedTimes++;let Ue=ae[T.__cacheKey];Ue!==void 0&&(ae[T.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(M)),T.__cacheKey=te,T.__webglTexture=ae[te].texture}return B}function Y(T,M,B){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);let ae=Te(T,M),te=M.source;t.bindTexture(ee,T.__webglTexture,i.TEXTURE0+B);let Ue=n.get(te);if(te.version!==Ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+B);let xe=ct.getPrimaries(ct.workingColorSpace),Ce=M.colorSpace===si?null:ct.getPrimaries(M.colorSpace),Ze=M.colorSpace===si||xe===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let pe=v(M.image,!1,s.maxTextureSize);pe=ve(M,pe);let Me=r.convert(M.format,M.colorSpace),ze=r.convert(M.type),ke=_(M.internalFormat,Me,ze,M.colorSpace,M.isVideoTexture);de(ee,M);let Fe,nt=M.mipmaps,Ke=M.isVideoTexture!==!0,ht=Ue.__version===void 0||ae===!0,k=te.dataReady,Se=R(M,pe);if(M.isDepthTexture)ke=x(M.format===Ps,M.type),ht&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ke,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ke,pe.width,pe.height,0,Me,ze,null));else if(M.isDataTexture)if(nt.length>0){Ke&&ht&&t.texStorage2D(i.TEXTURE_2D,Se,ke,nt[0].width,nt[0].height);for(let ie=0,W=nt.length;ie<W;ie++)Fe=nt[ie],Ke?k&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Fe.width,Fe.height,Me,ze,Fe.data):t.texImage2D(i.TEXTURE_2D,ie,ke,Fe.width,Fe.height,0,Me,ze,Fe.data);M.generateMipmaps=!1}else Ke?(ht&&t.texStorage2D(i.TEXTURE_2D,Se,ke,pe.width,pe.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Me,ze,pe.data)):t.texImage2D(i.TEXTURE_2D,0,ke,pe.width,pe.height,0,Me,ze,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ke,nt[0].width,nt[0].height,pe.depth);for(let ie=0,W=nt.length;ie<W;ie++)if(Fe=nt[ie],M.format!==on)if(Me!==null)if(Ke){if(k)if(M.layerUpdates.size>0){let oe=ac(Fe.width,Fe.height,M.format,M.type);for(let fe of M.layerUpdates){let be=Fe.data.subarray(fe*oe/Fe.data.BYTES_PER_ELEMENT,(fe+1)*oe/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,fe,Fe.width,Fe.height,1,Me,be)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Fe.width,Fe.height,pe.depth,Me,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,ke,Fe.width,Fe.height,pe.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Fe.width,Fe.height,pe.depth,Me,ze,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,ke,Fe.width,Fe.height,pe.depth,0,Me,ze,Fe.data)}else{Ke&&ht&&t.texStorage2D(i.TEXTURE_2D,Se,ke,nt[0].width,nt[0].height);for(let ie=0,W=nt.length;ie<W;ie++)Fe=nt[ie],M.format!==on?Me!==null?Ke?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Fe.width,Fe.height,Me,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,ke,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?k&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Fe.width,Fe.height,Me,ze,Fe.data):t.texImage2D(i.TEXTURE_2D,ie,ke,Fe.width,Fe.height,0,Me,ze,Fe.data)}else if(M.isDataArrayTexture)if(Ke){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ke,pe.width,pe.height,pe.depth),k)if(M.layerUpdates.size>0){let ie=ac(pe.width,pe.height,M.format,M.type);for(let W of M.layerUpdates){let oe=pe.data.subarray(W*ie/pe.data.BYTES_PER_ELEMENT,(W+1)*ie/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,pe.width,pe.height,1,Me,ze,oe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Me,ze,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,pe.width,pe.height,pe.depth,0,Me,ze,pe.data);else if(M.isData3DTexture)Ke?(ht&&t.texStorage3D(i.TEXTURE_3D,Se,ke,pe.width,pe.height,pe.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Me,ze,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ke,pe.width,pe.height,pe.depth,0,Me,ze,pe.data);else if(M.isFramebufferTexture){if(ht)if(Ke)t.texStorage2D(i.TEXTURE_2D,Se,ke,pe.width,pe.height);else{let ie=pe.width,W=pe.height;for(let oe=0;oe<Se;oe++)t.texImage2D(i.TEXTURE_2D,oe,ke,ie,W,0,Me,ze,null),ie>>=1,W>>=1}}else if(nt.length>0){if(Ke&&ht){let ie=se(nt[0]);t.texStorage2D(i.TEXTURE_2D,Se,ke,ie.width,ie.height)}for(let ie=0,W=nt.length;ie<W;ie++)Fe=nt[ie],Ke?k&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Me,ze,Fe):t.texImage2D(i.TEXTURE_2D,ie,ke,Me,ze,Fe);M.generateMipmaps=!1}else if(Ke){if(ht){let ie=se(pe);t.texStorage2D(i.TEXTURE_2D,Se,ke,ie.width,ie.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ze,pe)}else t.texImage2D(i.TEXTURE_2D,0,ke,Me,ze,pe);m(M)&&u(ee),Ue.__version=te.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Z(T,M,B){if(M.image.length!==6)return;let ee=Te(T,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let te=n.get(ae);if(ae.version!==te.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);let Ue=ct.getPrimaries(ct.workingColorSpace),xe=M.colorSpace===si?null:ct.getPrimaries(M.colorSpace),Ce=M.colorSpace===si||Ue===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let W=0;W<6;W++)!Ze&&!pe?Me[W]=v(M.image[W],!0,s.maxCubemapSize):Me[W]=pe?M.image[W].image:M.image[W],Me[W]=ve(M,Me[W]);let ze=Me[0],ke=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),nt=_(M.internalFormat,ke,Fe,M.colorSpace),Ke=M.isVideoTexture!==!0,ht=te.__version===void 0||ee===!0,k=ae.dataReady,Se=R(M,ze);de(i.TEXTURE_CUBE_MAP,M);let ie;if(Ze){Ke&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,nt,ze.width,ze.height);for(let W=0;W<6;W++){ie=Me[W].mipmaps;for(let oe=0;oe<ie.length;oe++){let fe=ie[oe];M.format!==on?ke!==null?Ke?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe,0,0,fe.width,fe.height,ke,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe,nt,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe,0,0,fe.width,fe.height,ke,Fe,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe,nt,fe.width,fe.height,0,ke,Fe,fe.data)}}}else{if(ie=M.mipmaps,Ke&&ht){ie.length>0&&Se++;let W=se(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,nt,W.width,W.height)}for(let W=0;W<6;W++)if(pe){Ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Me[W].width,Me[W].height,ke,Fe,Me[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,nt,Me[W].width,Me[W].height,0,ke,Fe,Me[W].data);for(let oe=0;oe<ie.length;oe++){let be=ie[oe].image[W].image;Ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe+1,0,0,be.width,be.height,ke,Fe,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe+1,nt,be.width,be.height,0,ke,Fe,be.data)}}else{Ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ke,Fe,Me[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,nt,ke,Fe,Me[W]);for(let oe=0;oe<ie.length;oe++){let fe=ie[oe];Ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe+1,0,0,ke,Fe,fe.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,oe+1,nt,ke,Fe,fe.image[W])}}}m(M)&&u(i.TEXTURE_CUBE_MAP),te.__version=ae.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function le(T,M,B,ee,ae,te){let Ue=r.convert(B.format,B.colorSpace),xe=r.convert(B.type),Ce=_(B.internalFormat,Ue,xe,B.colorSpace),Ze=n.get(M),pe=n.get(B);if(pe.__renderTarget=M,!Ze.__hasExternalTextures){let Me=Math.max(1,M.width>>te),ze=Math.max(1,M.height>>te);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,te,Ce,Me,ze,M.depth,0,Ue,xe,null):t.texImage2D(ae,te,Ce,Me,ze,0,Ue,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ae,pe.__webglTexture,0,ne(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ae,pe.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let ee=M.depthTexture,ae=ee&&ee.isDepthTexture?ee.type:null,te=x(M.stencilBuffer,ae),Ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=ne(M);ce(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,te,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,T)}else{let ee=M.textures;for(let ae=0;ae<ee.length;ae++){let te=ee[ae],Ue=r.convert(te.format,te.colorSpace),xe=r.convert(te.type),Ce=_(te.internalFormat,Ue,xe,te.colorSpace),Ze=ne(M);B&&ce(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ce,M.width,M.height):ce(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);let ae=ee.__webglTexture,te=ne(M);if(M.depthTexture.format===gs)ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(M.depthTexture.format===Ps)ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function He(T){let M=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){let ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",ae)};ee.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ee}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,T)}else if(B){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),he(M.__webglDepthbuffer[ee],T,!1);else{let ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),he(M.__webglDepthbuffer,T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(T,M,B){let ee=n.get(T);M!==void 0&&le(ee.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&He(T)}function Ge(T){let M=T.texture,B=n.get(T),ee=n.get(M);T.addEventListener("dispose",w);let ae=T.textures,te=T.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,a.memory.textures++),te){B.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[xe]=[];for(let Ce=0;Ce<M.mipmaps.length;Ce++)B.__webglFramebuffer[xe][Ce]=i.createFramebuffer()}else B.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)B.__webglFramebuffer[xe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let xe=0,Ce=ae.length;xe<Ce;xe++){let Ze=n.get(ae[xe]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ce(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let Ce=ae[xe];B.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[xe]);let Ze=r.convert(Ce.format,Ce.colorSpace),pe=r.convert(Ce.type),Me=_(Ce.internalFormat,Ze,pe,Ce.colorSpace,T.isXRRenderTarget===!0),ze=ne(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,B.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),he(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),de(i.TEXTURE_CUBE_MAP,M);for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ce=0;Ce<M.mipmaps.length;Ce++)le(B.__webglFramebuffer[xe][Ce],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce);else le(B.__webglFramebuffer[xe],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(M)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,Ce=ae.length;xe<Ce;xe++){let Ze=ae[xe],pe=n.get(Ze);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),de(i.TEXTURE_2D,Ze),le(B.__webglFramebuffer,T,Ze,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Ze)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),de(xe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ce=0;Ce<M.mipmaps.length;Ce++)le(B.__webglFramebuffer[Ce],T,M,i.COLOR_ATTACHMENT0,xe,Ce);else le(B.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,xe,0);m(M)&&u(xe),t.unbindTexture()}T.depthBuffer&&He(T)}function Oe(T){let M=T.textures;for(let B=0,ee=M.length;B<ee;B++){let ae=M[B];if(m(ae)){let te=b(T),Ue=n.get(ae).__webglTexture;t.bindTexture(te,Ue),u(te),t.unbindTexture()}}}let We=[],L=[];function it(T){if(T.samples>0){if(ce(T)===!1){let M=T.textures,B=T.width,ee=T.height,ae=i.COLOR_BUFFER_BIT,te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(T),xe=M.length>1;if(xe)for(let Ce=0;Ce<M.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let Ze=n.get(M[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,B,ee,0,0,B,ee,ae,i.NEAREST),l===!0&&(We.length=0,L.length=0,We.push(i.COLOR_ATTACHMENT0+Ce),T.depthBuffer&&T.resolveDepthBuffer===!1&&(We.push(te),L.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ce=0;Ce<M.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let Ze=n.get(M[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ne(T){return Math.min(s.maxSamples,T.samples)}function ce(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Q(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function ve(T,M){let B=T.colorSpace,ee=T.format,ae=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Ni&&B!==si&&(ct.getTransfer(B)===mt?(ee!==on||ae!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function se(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=ye,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ce}function L0(i,e){function t(n,s=si){let r,a=ct.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===$l)return i.RGB;if(n===on)return i.RGBA;if(n===Yl)return i.LUMINANCE;if(n===Zl)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===ro)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===oo)return i.RGBA_INTEGER;if(n===Sr||n===br||n===Er||n===Tr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===So||n===bo||n===Eo||n===To||n===wo||n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===Io||n===Po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wr)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Lo||n===Uo||n===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var U0=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:U0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,v=new yc,m=t.getContextAttributes(),u=null,b=null,_=[],x=[],R=new Ee,C=null,w=new Xt;w.viewport=new wt;let P=new Xt;P.viewport=new wt;let S=[w,P],y=new Xa,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=_[Y];return Z===void 0&&(Z=new _s,_[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=_[Y];return Z===void 0&&(Z=new _s,_[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=_[Y];return Z===void 0&&(Z=new _s,_[Y]=Z),Z.getHandSpace()};function F(Y){let Z=x.indexOf(Y.inputSource);if(Z===-1)return;let le=_[Z];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||a),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<_.length;Y++){let Z=x[Y];Z!==null&&(x[Y]=null,_[Y].disconnect(Z))}I=null,O=null,v.reset(),e.setRenderTarget(u),p=null,f=null,d=null,s=null,b=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,he=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?Ps:gs,he=m.stencil?Is:_i);let He={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Hn(f.textureWidth,f.textureHeight,{format:on,type:Vn,depthTexture:new lr(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Hn(p.framebufferWidth,p.framebufferHeight,{format:on,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(Y){for(let Z=0;Z<Y.removed.length;Z++){let le=Y.removed[Z],he=x.indexOf(le);he>=0&&(x[he]=null,_[he].disconnect(le))}for(let Z=0;Z<Y.added.length;Z++){let le=Y.added[Z],he=x.indexOf(le);if(he===-1){for(let He=0;He<_.length;He++)if(He>=x.length){x.push(le),he=He;break}else if(x[He]===null){x[He]=le,he=He;break}if(he===-1)break}let we=_[he];we&&we.connect(le)}}let U=new H,G=new H;function D(Y,Z,le){U.setFromMatrixPosition(Z.matrixWorld),G.setFromMatrixPosition(le.matrixWorld);let he=U.distanceTo(G),we=Z.projectionMatrix.elements,He=le.projectionMatrix.elements,ye=we[14]/(we[10]-1),Ge=we[14]/(we[10]+1),Oe=(we[9]+1)/we[5],We=(we[9]-1)/we[5],L=(we[8]-1)/we[0],it=(He[8]+1)/He[0],ne=ye*L,ce=ye*it,Q=he/(-L+it),ve=Q*-L;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ve),Y.translateZ(Q),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),we[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let se=ye+Q,T=Ge+Q,M=ne-ve,B=ce+(he-ve),ee=Oe*Ge/T*se,ae=We*Ge/T*se;Y.projectionMatrix.makePerspective(M,B,ee,ae,se,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function A(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,le=Y.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(le=v.depthFar)),y.near=P.near=w.near=Z,y.far=P.far=w.far=le,(I!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,O=y.far),w.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,y.layers.mask=w.layers.mask|P.layers.mask;let he=Y.parent,we=y.cameras;A(y,he);for(let He=0;He<we.length;He++)A(we[He],he);we.length===2?D(y,w,P):y.projectionMatrix.copy(w.projectionMatrix),re(Y,y,he)};function re(Y,Z,le){le===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ue=null;function de(Y,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let he=!1;le.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let ye=0;ye<le.length;ye++){let Ge=le[ye],Oe=null;if(p!==null)Oe=p.getViewport(Ge);else{let L=d.getViewSubImage(f,Ge);Oe=L.viewport,ye===0&&(e.setRenderTargetTextures(b,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(b))}let We=S[ye];We===void 0&&(We=new Xt,We.layers.enable(ye),We.viewport=new wt,S[ye]=We),We.matrix.fromArray(Ge.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ge.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ye===0&&(y.matrix.copy(We.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(We)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let ye=d.getDepthInformation(le[0]);ye&&ye.isValid&&ye.texture&&v.init(e,ye,s.renderState)}}for(let le=0;le<_.length;le++){let he=x[le],we=_[le];he!==null&&we!==void 0&&we.update(he,Z,c||a)}ue&&ue(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Te=new Pu;Te.setAnimationLoop(de),this.setAnimationLoop=function(Y){ue=Y},this.dispose=function(){}}},qi=new kn,F0=new Et;function N0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,nc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Qt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Qt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=e.get(u),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,qi.copy(x),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=_*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Qt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let b=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let x=_.program;n.uniformBlockBinding(b,x)}function c(b,_){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(b,R);let C=e.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let _=d();b.__bindingPointIndex=_;let x=i.createBuffer(),R=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],x=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,w=x.length;C<w;C++){let P=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,y=P.length;S<y;S++){let I=P[S];if(p(I,C,S,R)===!0){let O=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],N=0;for(let z=0;z<F.length;z++){let U=F[z],G=v(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,O+N,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,N),N+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,_,x,R){let C=b.value,w=_+"_"+x;if(R[w]===void 0)return typeof C=="number"||typeof C=="boolean"?R[w]=C:R[w]=C.clone(),!0;{let P=R[w];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return R[w]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(b){let _=b.uniforms,x=0,R=16;for(let w=0,P=_.length;w<P;w++){let S=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,I=S.length;y<I;y++){let O=S[y],F=Array.isArray(O.value)?O.value:[O.value];for(let N=0,z=F.length;N<z;N++){let U=F[N],G=v(U),D=x%R,A=D%G.boundary,re=D+A;x+=A,re!==0&&R-re<G.storage&&(x+=R-re),O.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=G.storage}}}let C=x%R;return C>0&&(x+=R-C),b.__size=x,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Ho=class{constructor(e={}){let{canvas:t=Kh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=Wt;let C=0,w=0,P=null,S=-1,y=null,I=new wt,O=new wt,F=null,N=new tt(0),z=0,U=t.width,G=t.height,D=1,A=null,re=null,ue=new wt(0,0,U,G),de=new wt(0,0,U,G),Te=!1,Y=new or,Z=!1,le=!1,he=new Et,we=new Et,He=new H,ye=new wt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function We(){return P===null?D:1}let L=n;function it(E,X){return t.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),L===null){let X="webgl2";if(L=it(X,E),L===null)throw it(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ne,ce,Q,ve,se,T,M,B,ee,ae,te,Ue,xe,Ce,Ze,pe,Me,ze,ke,Fe,nt,Ke,ht,k;function Se(){ne=new tg(L),ne.init(),Ke=new L0(L,ne),ce=new Ym(L,ne,e,Ke),Q=new I0(L,ne),ce.reverseDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),ve=new sg(L),se=new v0,T=new P0(L,ne,Q,se,ce,Ke,ve),M=new Km(x),B=new eg(x),ee=new hf(L),ht=new qm(L,ee),ae=new ng(L,ee,ve,ht),te=new ag(L,ae,ee,ve),ke=new rg(L,ce,T),pe=new Zm(se),Ue=new g0(x,M,B,ne,ce,ht,pe),xe=new N0(x,se),Ce=new y0,Ze=new T0(ne),ze=new Xm(x,M,B,Q,te,p,l),Me=new C0(x,te,ce),k=new B0(L,ve,ce,Q),Fe=new $m(L,ne,ve),nt=new ig(L,ne,ve),ve.programs=Ue.programs,x.capabilities=ce,x.extensions=ne,x.properties=se,x.renderLists=Ce,x.shadowMap=Me,x.state=Q,x.info=ve}Se();let ie=new _c(x,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(U,G,!1))},this.getSize=function(E){return E.set(U,G)},this.setSize=function(E,X,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,G=X,t.width=Math.floor(E*D),t.height=Math.floor(X*D),K===!0&&(t.style.width=E+"px",t.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(U*D,G*D).floor()},this.setDrawingBufferSize=function(E,X,K){U=E,G=X,D=K,t.width=Math.floor(E*K),t.height=Math.floor(X*K),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,X,K,j){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,X,K,j),Q.viewport(I.copy(ue).multiplyScalar(D).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,X,K,j){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,X,K,j),Q.scissor(O.copy(de).multiplyScalar(D).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){Q.setScissorTest(Te=E)},this.setOpaqueSort=function(E){A=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,K=!0){let j=0;if(E){let q=!1;if(P!==null){let ge=P.texture.format;q=ge===oo||ge===ao||ge===ro}if(q){let ge=P.texture.type,Re=ge===Vn||ge===_i||ge===Rs||ge===Is||ge===io||ge===so,De=ze.getClearColor(),Be=ze.getClearAlpha(),qe=De.r,$e=De.g,Ae=De.b;Re?(g[0]=qe,g[1]=$e,g[2]=Ae,g[3]=Be,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=qe,v[1]=$e,v[2]=Ae,v[3]=Be,L.clearBufferiv(L.COLOR,0,v))}else j|=L.COLOR_BUFFER_BIT}X&&(j|=L.DEPTH_BUFFER_BIT),K&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ze.dispose(),Ce.dispose(),Ze.dispose(),se.dispose(),M.dispose(),B.dispose(),te.dispose(),ht.dispose(),k.dispose(),Ue.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",yt),ie.removeEventListener("sessionend",_t),St.stop()};function W(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=ve.autoReset,X=Me.enabled,K=Me.autoUpdate,j=Me.needsUpdate,q=Me.type;Se(),ve.autoReset=E,Me.enabled=X,Me.autoUpdate=K,Me.needsUpdate=j,Me.type=q}function fe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function be(E){let X=E.target;X.removeEventListener("dispose",be),Ye(X)}function Ye(E){Xe(E),se.remove(E)}function Xe(E){let X=se.get(E).programs;X!==void 0&&(X.forEach(function(K){Ue.releaseProgram(K)}),E.isShaderMaterial&&Ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,K,j,q,ge){X===null&&(X=Ge);let Re=q.isMesh&&q.matrixWorld.determinant()<0,De=qn(E,X,K,j,q);Q.setMaterial(j,Re);let Be=K.index,qe=1;if(j.wireframe===!0){if(Be=ae.getWireframeAttribute(K),Be===void 0)return;qe=2}let $e=K.drawRange,Ae=K.attributes.position,je=$e.start*qe,ot=($e.start+$e.count)*qe;ge!==null&&(je=Math.max(je,ge.start*qe),ot=Math.min(ot,(ge.start+ge.count)*qe)),Be!==null?(je=Math.max(je,0),ot=Math.min(ot,Be.count)):Ae!=null&&(je=Math.max(je,0),ot=Math.min(ot,Ae.count));let pt=ot-je;if(pt<0||pt===1/0)return;ht.setup(q,j,De,K,Be);let V,$=Fe;if(Be!==null&&(V=ee.get(Be),$=nt,$.setIndex(V)),q.isMesh)j.wireframe===!0?(Q.setLineWidth(j.wireframeLinewidth*We()),$.setMode(L.LINES)):$.setMode(L.TRIANGLES);else if(q.isLine){let J=j.linewidth;J===void 0&&(J=1),Q.setLineWidth(J*We()),q.isLineSegments?$.setMode(L.LINES):q.isLineLoop?$.setMode(L.LINE_LOOP):$.setMode(L.LINE_STRIP)}else q.isPoints?$.setMode(L.POINTS):q.isSprite&&$.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))$.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let J=q._multiDrawStarts,Ie=q._multiDrawCounts,me=q._multiDrawCount,Ne=Be?ee.get(Be).bytesPerElement:1,Qe=se.get(j).currentProgram.getUniforms();for(let ut=0;ut<me;ut++)Qe.setValue(L,"_gl_DrawID",ut),$.render(J[ut]/Ne,Ie[ut])}else if(q.isInstancedMesh)$.renderInstances(je,pt,q.count);else if(K.isInstancedBufferGeometry){let J=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,J);$.renderInstances(je,pt,Ie)}else $.render(je,pt)};function _e(E,X,K){E.transparent===!0&&E.side===Nt&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,Xn(E,X,K),E.side=fn,E.needsUpdate=!0,Xn(E,X,K),E.side=Nt):Xn(E,X,K)}this.compile=function(E,X,K=null){K===null&&(K=E),u=Ze.get(K),u.init(X),_.push(u),K.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let j=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let De=ge[Re];_e(De,K,q),j.add(De)}else _e(ge,K,q),j.add(ge)}),u=_.pop(),j},this.compileAsync=function(E,X,K=null){let j=this.compile(E,X,K);return new Promise(q=>{function ge(){if(j.forEach(function(Re){se.get(Re).currentProgram.isReady()&&j.delete(Re)}),j.size===0){q(E);return}setTimeout(ge,10)}ne.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ve=null;function st(E){Ve&&Ve(E)}function yt(){St.stop()}function _t(){St.start()}let St=new Pu;St.setAnimationLoop(st),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(E){Ve=E,ie.setAnimationLoop(E),E===null?St.stop():St.start()},ie.addEventListener("sessionstart",yt),ie.addEventListener("sessionend",_t),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(X),X=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,X,P),u=Ze.get(E,_.length),u.init(X),_.push(u),we.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Y.setFromProjectionMatrix(we),le=this.localClippingEnabled,Z=pe.init(this.clippingPlanes,le),m=Ce.get(E,b.length),m.init(),b.push(m),ie.enabled===!0&&ie.isPresenting===!0){let ge=x.xr.getDepthSensingMesh();ge!==null&&Yt(ge,X,-1/0,x.sortObjects)}Yt(E,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(A,re),Oe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Oe&&ze.addToRenderList(m,E),this.info.render.frame++,Z===!0&&pe.beginShadows();let K=u.state.shadowsArray;Me.render(K,E,X),Z===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,q=m.transmissive;if(u.setupLights(),X.isArrayCamera){let ge=X.cameras;if(q.length>0)for(let Re=0,De=ge.length;Re<De;Re++){let Be=ge[Re];xn(j,q,E,Be)}Oe&&ze.render(E);for(let Re=0,De=ge.length;Re<De;Re++){let Be=ge[Re];vn(m,E,Be,Be.viewport)}}else q.length>0&&xn(j,q,E,X),Oe&&ze.render(E),vn(m,E,X);P!==null&&w===0&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,X),ht.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(u=_[_.length-1],Z===!0&&pe.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Yt(E,X,K,j){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){j&&ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(we);let Re=te.update(E),De=E.material;De.visible&&m.push(E,Re,De,K,ye.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let Re=te.update(E),De=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ye.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ye.copy(Re.boundingSphere.center)),ye.applyMatrix4(E.matrixWorld).applyMatrix4(we)),Array.isArray(De)){let Be=Re.groups;for(let qe=0,$e=Be.length;qe<$e;qe++){let Ae=Be[qe],je=De[Ae.materialIndex];je&&je.visible&&m.push(E,Re,je,K,ye.z,Ae)}}else De.visible&&m.push(E,Re,De,K,ye.z,null)}}let ge=E.children;for(let Re=0,De=ge.length;Re<De;Re++)Yt(ge[Re],X,K,j)}function vn(E,X,K,j){let q=E.opaque,ge=E.transmissive,Re=E.transparent;u.setupLightsView(K),Z===!0&&pe.setGlobalState(x.clippingPlanes,K),j&&Q.viewport(I.copy(j)),q.length>0&&Tn(q,X,K),ge.length>0&&Tn(ge,X,K),Re.length>0&&Tn(Re,X,K),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function xn(E,X,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new Hn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?bn:Vn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ge=u.state.transmissionRenderTarget[j.id],Re=j.viewport||I;ge.setSize(Re.z*x.transmissionResolutionScale,Re.w*x.transmissionResolutionScale);let De=x.getRenderTarget();x.setRenderTarget(ge),x.getClearColor(N),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Oe&&ze.render(K);let Be=x.toneMapping;x.toneMapping=Ln;let qe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),Z===!0&&pe.setGlobalState(x.clippingPlanes,j),Tn(E,K,j),T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge),ne.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ae=0,je=X.length;Ae<je;Ae++){let ot=X[Ae],pt=ot.object,V=ot.geometry,$=ot.material,J=ot.group;if($.side===Nt&&pt.layers.test(j.layers)){let Ie=$.side;$.side=Qt,$.needsUpdate=!0,ri(pt,K,j,V,$,J),$.side=Ie,$.needsUpdate=!0,$e=!0}}$e===!0&&(T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge))}x.setRenderTarget(De),x.setClearColor(N,z),qe!==void 0&&(j.viewport=qe),x.toneMapping=Be}function Tn(E,X,K){let j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ge=E.length;q<ge;q++){let Re=E[q],De=Re.object,Be=Re.geometry,qe=Re.group,$e=Re.material;$e.allowOverride===!0&&j!==null&&($e=j),De.layers.test(K.layers)&&ri(De,X,K,Be,$e,qe)}}function ri(E,X,K,j,q,ge){E.onBeforeRender(x,X,K,j,q,ge),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(x,X,K,j,E,ge),q.transparent===!0&&q.side===Nt&&q.forceSinglePass===!1?(q.side=Qt,q.needsUpdate=!0,x.renderBufferDirect(K,X,j,q,E,ge),q.side=fn,q.needsUpdate=!0,x.renderBufferDirect(K,X,j,q,E,ge),q.side=Nt):x.renderBufferDirect(K,X,j,q,E,ge),E.onAfterRender(x,X,K,j,q,ge)}function Xn(E,X,K){X.isScene!==!0&&(X=Ge);let j=se.get(E),q=u.state.lights,ge=u.state.shadowsArray,Re=q.state.version,De=Ue.getParameters(E,q.state,ge,X,K),Be=Ue.getProgramCacheKey(De),qe=j.programs;j.environment=E.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(E.isMeshStandardMaterial?B:M).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",be),qe=new Map,j.programs=qe);let $e=qe.get(Be);if($e!==void 0){if(j.currentProgram===$e&&j.lightsStateVersion===Re)return tn(E,De),$e}else De.uniforms=Ue.getUniforms(E),E.onBeforeCompile(De,x),$e=Ue.acquireProgram(De,Be),qe.set(Be,$e),j.uniforms=De.uniforms;let Ae=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=pe.uniform),tn(E,De),j.needsLights=Zi(E),j.lightsStateVersion=Re,j.needsLights&&(Ae.ambientLightColor.value=q.state.ambient,Ae.lightProbe.value=q.state.probe,Ae.directionalLights.value=q.state.directional,Ae.directionalLightShadows.value=q.state.directionalShadow,Ae.spotLights.value=q.state.spot,Ae.spotLightShadows.value=q.state.spotShadow,Ae.rectAreaLights.value=q.state.rectArea,Ae.ltc_1.value=q.state.rectAreaLTC1,Ae.ltc_2.value=q.state.rectAreaLTC2,Ae.pointLights.value=q.state.point,Ae.pointLightShadows.value=q.state.pointShadow,Ae.hemisphereLights.value=q.state.hemi,Ae.directionalShadowMap.value=q.state.directionalShadowMap,Ae.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ae.spotShadowMap.value=q.state.spotShadowMap,Ae.spotLightMatrix.value=q.state.spotLightMatrix,Ae.spotLightMap.value=q.state.spotLightMap,Ae.pointShadowMap.value=q.state.pointShadowMap,Ae.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=$e,j.uniformsList=null,$e}function ai(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Ds.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function tn(E,X){let K=se.get(E);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function qn(E,X,K,j,q){X.isScene!==!0&&(X=Ge),T.resetTextureUnits();let ge=X.fog,Re=j.isMeshStandardMaterial?X.environment:null,De=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ni,Be=(j.isMeshStandardMaterial?B:M).get(j.envMap||Re),qe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$e=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ae=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,ot=!!K.morphAttributes.color,pt=Ln;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pt=x.toneMapping);let V=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$=V!==void 0?V.length:0,J=se.get(j),Ie=u.state.lights;if(Z===!0&&(le===!0||E!==y)){let Ot=E===y&&j.id===S;pe.setState(j,E,Ot)}let me=!1;j.version===J.__version?(J.needsLights&&J.lightsStateVersion!==Ie.state.version||J.outputColorSpace!==De||q.isBatchedMesh&&J.batching===!1||!q.isBatchedMesh&&J.batching===!0||q.isBatchedMesh&&J.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&J.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&J.instancing===!1||!q.isInstancedMesh&&J.instancing===!0||q.isSkinnedMesh&&J.skinning===!1||!q.isSkinnedMesh&&J.skinning===!0||q.isInstancedMesh&&J.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&J.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&J.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&J.instancingMorph===!1&&q.morphTexture!==null||J.envMap!==Be||j.fog===!0&&J.fog!==ge||J.numClippingPlanes!==void 0&&(J.numClippingPlanes!==pe.numPlanes||J.numIntersection!==pe.numIntersection)||J.vertexAlphas!==qe||J.vertexTangents!==$e||J.morphTargets!==Ae||J.morphNormals!==je||J.morphColors!==ot||J.toneMapping!==pt||J.morphTargetsCount!==$)&&(me=!0):(me=!0,J.__version=j.version);let Ne=J.currentProgram;me===!0&&(Ne=Xn(j,X,q));let Qe=!1,ut=!1,Pt=!1,ft=Ne.getUniforms(),nn=J.uniforms;if(Q.useProgram(Ne.program)&&(Qe=!0,ut=!0,Pt=!0),j.id!==S&&(S=j.id,ut=!0),Qe||y!==E){Q.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),jh(he),Qh(he),ft.setValue(L,"projectionMatrix",he)):ft.setValue(L,"projectionMatrix",E.projectionMatrix),ft.setValue(L,"viewMatrix",E.matrixWorldInverse);let sn=ft.map.cameraPosition;sn!==void 0&&sn.setValue(L,He.setFromMatrixPosition(E.matrixWorld)),ce.logarithmicDepthBuffer&&ft.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ft.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ut=!0,Pt=!0)}if(q.isSkinnedMesh){ft.setOptional(L,q,"bindMatrix"),ft.setOptional(L,q,"bindMatrixInverse");let Ot=q.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),ft.setValue(L,"boneTexture",Ot.boneTexture,T))}q.isBatchedMesh&&(ft.setOptional(L,q,"batchingTexture"),ft.setValue(L,"batchingTexture",q._matricesTexture,T),ft.setOptional(L,q,"batchingIdTexture"),ft.setValue(L,"batchingIdTexture",q._indirectTexture,T),ft.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&ft.setValue(L,"batchingColorTexture",q._colorsTexture,T));let Zt=K.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ke.update(q,K,Ne),(ut||J.receiveShadow!==q.receiveShadow)&&(J.receiveShadow=q.receiveShadow,ft.setValue(L,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(nn.envMap.value=Be,nn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(nn.envMapIntensity.value=X.environmentIntensity),ut&&(ft.setValue(L,"toneMappingExposure",x.toneMappingExposure),J.needsLights&&Ei(nn,Pt),ge&&j.fog===!0&&xe.refreshFogUniforms(nn,ge),xe.refreshMaterialUniforms(nn,j,D,G,u.state.transmissionRenderTarget[E.id]),Ds.upload(L,ai(J),nn,T)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ds.upload(L,ai(J),nn,T),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ft.setValue(L,"center",q.center),ft.setValue(L,"modelViewMatrix",q.modelViewMatrix),ft.setValue(L,"normalMatrix",q.normalMatrix),ft.setValue(L,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ot=j.uniformsGroups;for(let sn=0,qo=Ot.length;sn<qo;sn++){let Ti=Ot[sn];k.update(Ti,Ne),k.bind(Ti,Ne)}}return Ne}function Ei(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Zi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,X,K){let j=se.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=X,se.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let K=se.get(E);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};let Ki=L.createFramebuffer();this.setRenderTarget=function(E,X=0,K=0){P=E,C=X,w=K;let j=!0,q=null,ge=!1,Re=!1;if(E){let Be=se.get(E);if(Be.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Be.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Be.__hasExternalTextures)T.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(Be.__boundDepthTexture!==Ae){if(Ae!==null&&se.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Re=!0);let $e=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[X])?q=$e[X][K]:q=$e[X],ge=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?q=se.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[K]:q=$e,I.copy(E.viewport),O.copy(E.scissor),F=E.scissorTest}else I.copy(ue).multiplyScalar(D).floor(),O.copy(de).multiplyScalar(D).floor(),F=Te;if(K!==0&&(q=Ki),Q.bindFramebuffer(L.FRAMEBUFFER,q)&&j&&Q.drawBuffers(E,q),Q.viewport(I),Q.scissor(O),Q.setScissorTest(F),ge){let Be=se.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,Be.__webglTexture,K)}else if(Re){let Be=se.get(E.texture),qe=X;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,K,qe)}else if(E!==null&&K!==0){let Be=se.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(E,X,K,j,q,ge,Re){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){Q.bindFramebuffer(L.FRAMEBUFFER,De);try{let Be=E.texture,qe=Be.format,$e=Be.type;if(!ce.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-j&&K>=0&&K<=E.height-q&&L.readPixels(X,K,j,q,Ke.convert(qe),Ke.convert($e),ge)}finally{let Be=P!==null?se.get(P).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,X,K,j,q,ge,Re){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De)if(X>=0&&X<=E.width-j&&K>=0&&K<=E.height-q){Q.bindFramebuffer(L.FRAMEBUFFER,De);let Be=E.texture,qe=Be.format,$e=Be.type;if(!ce.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),L.readPixels(X,K,j,q,Ke.convert(qe),Ke.convert($e),0);let je=P!==null?se.get(P).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,je);let ot=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jh(L,ot,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.deleteBuffer(Ae),L.deleteSync(ot),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,K=0){let j=Math.pow(2,-K),q=Math.floor(E.image.width*j),ge=Math.floor(E.image.height*j),Re=X!==null?X.x:0,De=X!==null?X.y:0;T.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Re,De,q,ge),Q.unbindTexture()};let bt=L.createFramebuffer(),Dn=L.createFramebuffer();this.copyTextureToTexture=function(E,X,K=null,j=null,q=0,ge=null){ge===null&&(q!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=q,q=0):ge=0);let Re,De,Be,qe,$e,Ae,je,ot,pt,V=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(K!==null)Re=K.max.x-K.min.x,De=K.max.y-K.min.y,Be=K.isBox3?K.max.z-K.min.z:1,qe=K.min.x,$e=K.min.y,Ae=K.isBox3?K.min.z:0;else{let Zt=Math.pow(2,-q);Re=Math.floor(V.width*Zt),De=Math.floor(V.height*Zt),E.isDataArrayTexture?Be=V.depth:E.isData3DTexture?Be=Math.floor(V.depth*Zt):Be=1,qe=0,$e=0,Ae=0}j!==null?(je=j.x,ot=j.y,pt=j.z):(je=0,ot=0,pt=0);let $=Ke.convert(X.format),J=Ke.convert(X.type),Ie;X.isData3DTexture?(T.setTexture3D(X,0),Ie=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(T.setTexture2DArray(X,0),Ie=L.TEXTURE_2D_ARRAY):(T.setTexture2D(X,0),Ie=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let me=L.getParameter(L.UNPACK_ROW_LENGTH),Ne=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Qe=L.getParameter(L.UNPACK_SKIP_PIXELS),ut=L.getParameter(L.UNPACK_SKIP_ROWS),Pt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,V.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,V.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae);let ft=E.isDataArrayTexture||E.isData3DTexture,nn=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Zt=se.get(E),Ot=se.get(X),sn=se.get(Zt.__renderTarget),qo=se.get(Ot.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,sn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let Ti=0;Ti<Be;Ti++)ft&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(E).__webglTexture,q,Ae+Ti),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(X).__webglTexture,ge,pt+Ti)),L.blitFramebuffer(qe,$e,Re,De,je,ot,Re,De,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||se.has(E)){let Zt=se.get(E),Ot=se.get(X);Q.bindFramebuffer(L.READ_FRAMEBUFFER,bt),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dn);for(let sn=0;sn<Be;sn++)ft?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,q,Ae+sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,q),nn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,ge,pt+sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ot.__webglTexture,ge),q!==0?L.blitFramebuffer(qe,$e,Re,De,je,ot,Re,De,L.COLOR_BUFFER_BIT,L.NEAREST):nn?L.copyTexSubImage3D(Ie,ge,je,ot,pt+sn,qe,$e,Re,De):L.copyTexSubImage2D(Ie,ge,je,ot,qe,$e,Re,De);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else nn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ie,ge,je,ot,pt,Re,De,Be,$,J,V.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,ge,je,ot,pt,Re,De,Be,$,V.data):L.texSubImage3D(Ie,ge,je,ot,pt,Re,De,Be,$,J,V):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,je,ot,Re,De,$,J,V.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,je,ot,V.width,V.height,$,V.data):L.texSubImage2D(L.TEXTURE_2D,ge,je,ot,Re,De,$,J,V);L.pixelStorei(L.UNPACK_ROW_LENGTH,me),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ne),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pt),ge===0&&X.generateMipmaps&&L.generateMipmap(Ie),Q.unbindTexture()},this.copyTextureToTexture3D=function(E,X,K=null,j=null,q=0){return Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,K,j,q)},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){C=0,w=0,P=null,Q.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var cn=6.4,En=7.2,Un=.34,Bt=cn*.97,en=En*.97,H0=1.18,k0=1.54,Mi=8,z0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77],zo=28,Sc=127;function dt(i,e,t){return i<e?e:i>t?t:i}function zu(i,e,t){let n=dt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function V0(i){let e=dt(i,0,5),t=[0,0,0,0,0,0],n=Math.min(4,Math.floor(e)),s=zu(0,1,e-n);return t[n]=1-s,t[n+1]=s,t}var Nu=[{eye:[-7.55,5.45,8.65],target:[.18,.14,.14],fov:41},{eye:[-6.85,5.75,8.3],target:[.18,.22,.18],fov:41},{eye:[-9.15,5.1,6.75],target:[.22,.54,.2],fov:41},{eye:[-6.95,4.4,8.15],target:[.18,.3,.22],fov:41},{eye:[-4.45,8.65,8],target:[.14,.16,.22],fov:40},{eye:[-6.85,5.2,9.75],target:[.2,.48,.5],fov:41}];function G0(i,e=0,t=0){let n=dt(i,0,5),s=Math.min(4,Math.floor(n)),r=Math.min(5,s+1),a=zu(0,1,n-s),o=Nu[s],l=Nu[r],c=[o.target[0]+(l.target[0]-o.target[0])*a,o.target[1]+(l.target[1]-o.target[1])*a,o.target[2]+(l.target[2]-o.target[2])*a],h=o.eye[0]+(l.eye[0]-o.eye[0])*a,d=o.eye[1]+(l.eye[1]-o.eye[1])*a,f=o.eye[2]+(l.eye[2]-o.eye[2])*a;if(Math.abs(e)>1e-5||Math.abs(t)>1e-5){let p=h-c[0],g=d-c[1],v=f-c[2],m=Math.hypot(p,g,v),u=Math.atan2(p,v)+e,b=Math.asin(dt(g/Math.max(m,1e-5),-.95,.95)),_=dt(b+t,.16,1.32),x=Math.cos(_);h=c[0]+m*x*Math.sin(u),d=c[1]+m*Math.sin(_),f=c[2]+m*x*Math.cos(u)}return{eye:[h,d,f],target:c,fov:o.fov+(l.fov-o.fov)*a}}function Go(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function W0(i,e,t,n,s,r=!0){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),l=new bs(a);l.minFilter=Ft,l.magFilter=Ft,l.generateMipmaps=!1,l.colorSpace=Wt;let c=new Ms({map:l,transparent:!0,depthTest:r,depthWrite:!1}),h=new rr(c);return h.scale.set(t,n,1),h.renderOrder=s,{sprite:h,canvas:a,ctx:o,texture:l,lastKey:""}}function bc(i,e,t,n,s,r=fn){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),l=new bs(a);l.minFilter=Ft,l.magFilter=Ft,l.generateMipmaps=!1,l.colorSpace=Wt;let c=new an(t,n),h=new It({map:l,transparent:!0,depthTest:!0,depthWrite:!1,side:r}),d=new lt(c,h);return d.renderOrder=s,{mesh:d,canvas:a,ctx:o,texture:l,lastKey:""}}function X0(i){let e=i.trim();return e.toUpperCase().startsWith("DC")?"DC":e.includes(" ")&&e.endsWith("Hz")?e.split(" ")[0]:e}function Bu(i,e,t,n=!1){let s=`${e}|${t}|${n?1:0}`;if(i.lastKey===s)return;i.lastKey=s;let{ctx:r,canvas:a}=i,o=a.width,l=a.height;r.clearRect(0,0,o,l);let c=6;Go(r,c,c,o-c*2,l-c*2,18),t==="brightest"?(r.fillStyle="rgba(7, 40, 68, 0.96)",r.fill(),r.lineWidth=n?6:4.5,r.strokeStyle=n?"#f0f9ff":"#38bdf8",r.stroke()):t==="darkest"?(r.fillStyle="rgba(7, 11, 20, 0.82)",r.fill(),r.lineWidth=n?4.5:2,r.strokeStyle=n?"#94a3b8":"rgba(71, 85, 105, 0.36)",r.stroke()):(r.fillStyle="rgba(10, 18, 34, 0.88)",r.fill(),r.lineWidth=n?4.5:2.5,r.strokeStyle=n?"#7dd3fc":"rgba(148, 184, 224, 0.34)",r.stroke());let h=e.length<=2?48:e.length<=4?40:31;r.font=`700 ${h}px "JetBrains Mono", ui-monospace, monospace`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=t==="brightest"?"#f8fafc":t==="darkest"?"#64748b":"#cbd5e1",r.fillText(e,o*.5,l*.52),i.texture.needsUpdate=!0}function Ou(i,e,t){let n=`${e}|${t}`;if(i.lastKey===n)return;i.lastKey=n;let{ctx:s,canvas:r}=i,a=r.width,o=r.height;s.clearRect(0,0,a,o),Go(s,5,5,a-10,o-10,14),t==="pos"?(s.fillStyle="rgba(8, 30, 52, 0.90)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(56, 189, 248, 0.80)",s.stroke(),s.fillStyle="#bae6fd"):t==="neg"?(s.fillStyle="rgba(44, 18, 22, 0.90)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(251, 146, 60, 0.80)",s.stroke(),s.fillStyle="#fed7aa"):(s.fillStyle="rgba(10, 17, 30, 0.72)",s.fill(),s.lineWidth=2,s.strokeStyle="rgba(100, 116, 139, 0.34)",s.stroke(),s.fillStyle="#64748b"),s.font='700 34px "JetBrains Mono", ui-monospace, monospace',s.textAlign="center",s.textBaseline="middle",s.fillText(`S${e+1}`,a*.5,o*.53),i.texture.needsUpdate=!0}function q0(i,e,t,n){let s=t>=99.95?"99.9%":`${t.toFixed(1)}%`,r=`${e}|${s}|${n}`;if(i.lastKey===r)return;i.lastKey=r;let{ctx:a,canvas:o}=i,l=o.width,c=o.height;a.clearRect(0,0,l,c);let h=n==="locked",d=8;Go(a,d,d,l-d*2,c-d*2,22),a.fillStyle=h?"rgba(6, 26, 48, 0.94)":"rgba(10, 16, 30, 0.88)",a.fill(),a.lineWidth=h?4.5:3,a.strokeStyle=h?"#38bdf8":"rgba(148, 184, 224, 0.42)",a.stroke(),a.textAlign="center",a.textBaseline="middle",a.font='700 22px "JetBrains Mono", ui-monospace, monospace',a.fillStyle=h?"#38bdf8":"#94a3b8",a.fillText(h?"MOST LIGHT \xB7 PREDICTION":n==="blank"?"BLANK SLAB (\u03B3=0) \xB7 NO WEIGHTS":"PEAK LIGHT \xB7 FLAT",l*.5,c*.28);let f=n==="blank"?`raw peak ${e} \xB7 ${s}`:`${e}  \xB7  ${s}`,p=f.length<=12?44:f.length<=17?36:30;a.font=`700 ${p}px "JetBrains Mono", ui-monospace, monospace`,a.fillStyle=h?"#f8fafc":"#cbd5e1",a.fillText(f,l*.5,c*.69),i.texture.needsUpdate=!0}function Hu(i,e,t){let n=`${e}|${t?1:0}`;if(i.lastKey===n)return;i.lastKey=n;let{ctx:s,canvas:r}=i,a=r.width,o=r.height;s.clearRect(0,0,a,o);let l=8;Go(s,l,l,a-l*2,o-l*2,24),s.fillStyle=t?"rgba(6, 28, 25, 0.94)":"rgba(12, 18, 32, 0.88)",s.fill(),s.lineWidth=t?4.5:3,s.strokeStyle=t?"rgba(52, 211, 153, 0.92)":"rgba(148, 163, 184, 0.44)",s.stroke();let c,h,d;t?e==="image"?(c="AI MODEL WEIGHTS \xB7 \u0394n(x, z) MASK",h="Handwriting Recognition Model",d="Pre-calculated weights compiled as optical mask"):e==="audio"?(c="AI MODEL WEIGHTS \xB7 \u0394n(x, z) MASK",h="Audio Filterbank Model (DCT-II)",d="Pre-calculated weights compiled as optical mask"):(c="AI MODEL WEIGHTS \xB7 \u0394n(x, z) MASK",h="Next-Token Projection Model",d="Pre-calculated weights compiled as optical mask"):(c="BLANK CRYSTAL (\u03B3 = 0) \xB7 NO WEIGHTS",h="No AI Model Weights Projected",d="Toggle Compiled (\u03B3=1) to project \u0394n(x, z) mask"),s.textAlign="center",s.textBaseline="middle",s.font='700 26px "JetBrains Mono", ui-monospace, monospace',s.fillStyle=t?"#34d399":"#94a3b8",s.fillText(c,a*.5,o*.23),s.font='700 42px "Inter", -apple-system, BlinkMacSystemFont, sans-serif',s.fillStyle=t?"#f8fafc":"#cbd5e1",s.fillText(h,a*.5,o*.54),s.font='600 24px "JetBrains Mono", ui-monospace, monospace',s.fillStyle=t?"#a7f3d0":"#94a3b8",s.fillText(d,a*.5,o*.81),i.texture.needsUpdate=!0}var ln=`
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
`;function $0(){let i=cn*.5,e=En*.5,t=.22,n=new ws;n.moveTo(-i+t,-e),n.lineTo(i-t,-e),n.lineTo(i,-e+t),n.lineTo(i,e-t),n.lineTo(i-t,e),n.lineTo(-i+t,e),n.lineTo(-i,e-t),n.lineTo(-i,-e+t),n.closePath();let s=new vr(n,{depth:Un-.08,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:1});return s.rotateX(Math.PI*.5),s.translate(0,-.04,0),s.computeVertexNormals(),s}function ku(i,e){let t=i.length;for(let n=0;n<t;n++)e[n]=Ac(i[n])}var Vo=class{constructor(e,t){this.kind="webgl";this.disposables=[];this.texNx=2;this.texNz=2;this.t0HalfBuf=null;this.t1HalfBuf=null;this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=z0;this.inputSlotGroups=[];this.inputCores=[];this.inputStreaks=[];this.inputCollars=[];this.inputTagLabels=[];this.inputHitMeshes=[];this.detectorSlotGroups=[];this.detectorPillars=[];this.detectorCaps=[];this.detectorHalos=[];this.detectorGhostBoxes=[];this.detectorGhostEdges=[];this.detectorLabels=[];this.detectorHitMeshes=[];this.raycaster=new yr;this.pointerNdc=new Ee;this.hoveredKind=null;this.hoveredIndex=-1;this.lastRenderState=null;this.lastDispPowers=new Float64Array(Mi);this.lastTotalDispP=0;this.lastDispWinnerIdx=0;this.lastDispDarkestIdx=0;this.ambientCleanMode=!1;this.destroyed=!1;this.canvas=e,t&&(this.channelX=t.channelX),this.renderer=new Ho({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setClearColor(461588,1),this.renderer.toneMapping=Ln;let n=this.renderer.capabilities.isWebGL2,s=n||this.renderer.extensions.has("OES_texture_float"),r=this.renderer.extensions.has("OES_texture_float_linear"),a=n||this.renderer.extensions.has("OES_texture_half_float"),o=n||this.renderer.extensions.has("OES_texture_half_float_linear");s&&r?(this.texType=gn,this.texFilter=Ft):a&&o?(this.texType=bn,this.texFilter=Ft):s?(this.texType=gn,this.texFilter=kt):(this.texType=bn,this.texFilter=kt),this.scene=new ir,this.scene.background=new tt(461588),this.scene.fog=new nr(461588,.035),this.camera=new Xt(38,16/10,.1,60),this.t0Tex=this.createFieldDataTexture(2,2),this.t1Tex=this.createFieldDataTexture(2,2),this.sharedUniforms={uT0:{value:this.t0Tex},uT1:{value:this.t1Tex},uTexelSize:{value:new Ee(1/192,1/128)},uW0:{value:1},uW1:{value:0},uW2:{value:0},uW3:{value:0},uW4:{value:0},uW5:{value:0},uH:{value:H0},uIref:{value:1},uIncoherentMix:{value:0},uWeightGamma:{value:0},uKDiff:{value:t?.kDiff??.0054},uScanZ:{value:.5},uOpticalPhase:{value:0},uPockelsY:{value:.04},uMaskVis:{value:0},uCatchmentPsi:{value:new Ee(0,0)}},this.buildFloorGrid(),this.buildDielectricCrystalSlab(),this.buildInputFiberCouplers(),this.buildOutputPhotodiodeArray(),this.buildPrimaryWavefieldSurface(),this.ghostVeilLines=this.buildGhostIncoherentVeil();let l=this.buildPockelsExplodedLayer();this.pockelsGroup=l.group,this.pockelsPlaneMesh=l.plane,this.pockelsBorder=l.border,this.pockelsBeams=l.beams,this.pockelsForceArrows=l.forceArrows,this.weightMaskCallout=l.callout,this.weightMaskStemLine=l.stemLine,this.weightMaskStemPosAttr=l.stemPosAttr,this.weightMaskAnchorDot=l.anchorDot;let c=this.buildPoyntingFluxLayer();this.poyntingGroup=c.group,this.poyntingLines=c.lines,this.poyntingPosAttr=c.posAttr,this.poyntingUvAttr=c.uvAttr,this.poyntingKappaAttr=c.kappaAttr,this.poyntingCatchAttr=c.catchAttr,this.poyntingIntenAttr=c.intenAttr,this.crossSectionGroup=this.buildMetrologyCrossSections(),this.ridgelineGroup=this.buildRidgelineSlices();let h=this.buildLaserScanPlane();this.scanPlaneGroup=h.group,this.scanUpperLine=h.upperLine}createFieldDataTexture(e,t){let n=e*t*4,s=this.texType===bn?new Uint16Array(n):new Float32Array(n),r=new ar(s,e,t,on,this.texType);return r.minFilter=this.texFilter,r.magFilter=this.texFilter,r.wrapS=In,r.wrapT=In,r.generateMipmaps=!1,r.needsUpdate=!0,r}channelWorldX(e){return(this.channelX[e]??-.77+1.54*e/7)*(Bt*.5)}syncChannelPositions(){for(let e=0;e<Mi;e++){let t=this.channelWorldX(e);this.inputSlotGroups[e]&&(this.inputSlotGroups[e].position.x=t),this.detectorSlotGroups[e]&&(this.detectorSlotGroups[e].position.x=t)}}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.sharedUniforms.uKDiff.value=s.kDiff,s.channelX!==this.channelX&&(this.channelX=s.channelX,this.syncChannelPositions()));let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e;(r!==this.texNx||a!==this.texNz)&&(this.t0Tex.dispose(),this.t1Tex.dispose(),this.texNx=r,this.texNz=a,this.t0Tex=this.createFieldDataTexture(r,a),this.t1Tex=this.createFieldDataTexture(r,a),this.sharedUniforms.uT0.value=this.t0Tex,this.sharedUniforms.uT1.value=this.t1Tex,this.sharedUniforms.uTexelSize.value.set(1/r,1/a),this.texType===bn&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data)),this.texType===bn?((!this.t0HalfBuf||this.t0HalfBuf.length!==o.length)&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data),ku(o,this.t0HalfBuf),ku(l,this.t1HalfBuf)):(this.t0Tex.image.data.set(o),this.t1Tex.image.data.set(l)),this.t0Tex.needsUpdate=!0,this.t1Tex.needsUpdate=!0,this.sharedUniforms.uIref.value=Math.max(t.refs.iRef,1e-6),this.sharedUniforms.uCatchmentPsi.value.set(e.winnerCatchmentPsi[0],e.winnerCatchmentPsi[1]),this.updatePoyntingGeometry(e)}updatePoyntingGeometry(e){let t=Dr(e,zo),n=this.poyntingPosAttr.array,s=this.poyntingUvAttr.array,r=this.poyntingKappaAttr.array,a=this.poyntingCatchAttr.array,o=this.poyntingIntenAttr.array,l=zo*Sc*2,c=0;for(let h=0;h<t.length&&h<zo;h++){let d=t[h],f=d.u.length,p=d.inWinnerCatchment?1:0,g=f-1>Sc?2:1;for(let v=0;v+g<f&&!(c+2>l);v+=g){let m=Math.min(f-1,v+g),u=d.u[v],b=d.v[v],_=d.u[m],x=d.v[m],R=c*3;n[R]=(u-.5)*Bt,n[R+1]=0,n[R+2]=(b-.5)*en;let C=c*2;s[C]=u,s[C+1]=b,r[c]=d.kappa[v],a[c]=p,o[c]=d.intensity[v],c++;let w=c*3;n[w]=(_-.5)*Bt,n[w+1]=0,n[w+2]=(x-.5)*en;let P=c*2;s[P]=_,s[P+1]=x,r[c]=d.kappa[m],a[c]=p,o[c]=d.intensity[m],c++}}this.poyntingLines.geometry.setDrawRange(0,c),this.poyntingPosAttr.needsUpdate=!0,this.poyntingUvAttr.needsUpdate=!0,this.poyntingKappaAttr.needsUpdate=!0,this.poyntingCatchAttr.needsUpdate=!0,this.poyntingIntenAttr.needsUpdate=!0}buildFloorGrid(){let e=new an(24,24,1,1);e.rotateX(-Math.PI*.5);let t=new xt({transparent:!0,depthWrite:!1,uniforms:{uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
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

          float scanWorldZ = mix(${(-en*.5).toFixed(3)}, ${(en*.5).toFixed(3)}, uScanZ);
          float scanHalo = exp(-pow((p.y - scanWorldZ) * 2.2, 2.0)) * smoothstep(5.4, 2.6, abs(p.x));

          vec3 col = vec3(0.24, 0.45, 0.72) * (majorLine * 0.24 + minorLine * 0.07);
          col += vec3(0.22, 0.74, 0.97) * scanHalo * 0.12;

          float alpha = (majorLine * 0.28 + minorLine * 0.09 + scanHalo * 0.14) * radialFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),n=new lt(e,t);n.position.y=-Un-.025,this.scene.add(n),this.disposables.push(e,t)}buildDielectricCrystalSlab(){let e=$0(),t=new xt({transparent:!0,depthWrite:!0,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${ln}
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
            (vWorldPos.x / ${Bt.toFixed(4)}) + 0.5,
            (vWorldPos.z / ${en.toFixed(4)}) + 0.5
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
      `}),n=new lt(e,t);n.renderOrder=1,this.scene.add(n);let s=new Oi(e,24),r=new _n({color:6333946,transparent:!0,opacity:.46}),a=new Mn(s,r);a.renderOrder=2,this.scene.add(a),this.disposables.push(e,t,s,r)}buildInputFiberCouplers(){let e=new Ht,t=new Ts(.082,.092,.42,12);t.rotateX(Math.PI*.5);let n=new It({color:1450552}),s=new Ts(.108,.108,.06,12);s.rotateX(Math.PI*.5);let r=new Cs(.062,12,12),a=new an(.07,.82);a.rotateX(-Math.PI*.5);let o=-En*.5;for(let l=0;l<Mi;l++){let c=new Ht;c.position.set(this.channelWorldX(l),0,0);let h=new lt(t,n);h.position.set(0,-.14,o-.24),c.add(h);let d=new It({color:3044790}),f=new lt(s,d);f.position.set(0,-.14,o-.04),c.add(f),this.inputCollars.push(f),this.disposables.push(d);let p=new It({color:3718648,transparent:!0,opacity:.9}),g=new lt(r,p);g.position.set(0,-.055,o+.025),c.add(g),this.inputCores.push(g),this.disposables.push(p);let v=new It({color:3718648,transparent:!0,opacity:.35,blending:Sn,depthWrite:!1}),m=new lt(a,v);m.position.set(0,.018,o-.44),c.add(m),this.inputStreaks.push(m),this.disposables.push(v);let u=W0(128,72,.42,.24,38,!0);u.sprite.position.set(0,-.04,o-.62),Ou(u,l,"off"),c.add(u.sprite),this.inputTagLabels.push(u),this.disposables.push(u.texture,u.sprite.material);let b=new jt(.64,.56,1.1),_=new It({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),x=new lt(b,_);x.position.set(0,0,o-.35),x.userData={hoverKind:"input",hoverIndex:l},c.add(x),this.inputHitMeshes.push(x),this.disposables.push(b,_),e.add(c),this.inputSlotGroups.push(c)}this.scene.add(e),this.disposables.push(t,n,s,r,a)}buildOutputPhotodiodeArray(){let e=new Ht,t=En*.5+.24,n=new jt(cn*.94,.14,.46),s=new It({color:857640}),r=new lt(n,s);r.position.set(0,-Un+.07,t),e.add(r);let a=new Oi(n),o=new _n({color:3718648,transparent:!0,opacity:.3}),l=new Mn(a,o);l.position.copy(r.position),e.add(l);let c=new jt(.46,.06,.34),h=new It({color:1715274}),d=new jt(.32,1,.2);d.translate(0,.5,0);let f=new jt(.36,.045,.24),p=new jt(.44,1,.3);p.translate(0,.5,0);let g=new jt(.42,1,.28);g.translate(0,.5,0);let v=new Oi(g),m=-Un+.19;for(let b=0;b<Mi;b++){let _=new Ht;_.position.set(this.channelWorldX(b),0,0);let x=new lt(c,h);x.position.set(0,-Un+.16,t),_.add(x);let R=new It({color:3044790,transparent:!0,opacity:.85}),C=new lt(d,R);C.position.set(0,m,t),C.renderOrder=6,_.add(C),this.detectorPillars.push(C),this.disposables.push(R);let w=new It({color:14742270,transparent:!0,opacity:.92}),P=new lt(f,w);P.position.set(0,m+.08,t),P.renderOrder=7,_.add(P),this.detectorCaps.push(P),this.disposables.push(w);let S=new It({color:3718648,transparent:!0,opacity:.15,blending:Sn,depthWrite:!1}),y=new lt(p,S);y.position.set(0,m,t),y.renderOrder=8,_.add(y),this.detectorHalos.push(y),this.disposables.push(S);let I=new It({color:9741240,transparent:!0,opacity:.08,depthWrite:!1}),O=new lt(g,I);O.position.set(0,m,t),O.renderOrder=9,_.add(O),this.detectorGhostBoxes.push(O),this.disposables.push(I);let F=new _n({color:13358561,transparent:!0,opacity:.52,depthWrite:!1}),N=new Mn(v,F);N.position.set(0,m,t),N.renderOrder=10,_.add(N),this.detectorGhostEdges.push(N),this.disposables.push(F);let z=bc(240,96,.62,.25,22,Nt);z.mesh.position.set(0,-Un+.1,t+.46),z.mesh.rotation.x=-Math.PI*.34,Bu(z,String(b),"normal"),_.add(z.mesh),this.detectorLabels.push(z),this.disposables.push(z.mesh.geometry,z.texture,z.mesh.material);let U=new jt(.66,1.8,1.15),G=new It({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),D=new lt(U,G);D.position.set(0,m+.65,t+.2),D.userData={hoverKind:"output",hoverIndex:b},_.add(D),this.detectorHitMeshes.push(D),this.disposables.push(U,G),e.add(_),this.detectorSlotGroups.push(_)}let u=cn*.5+.34;this.winnerCallout=bc(560,148,2.55,.67,24,fn),this.winnerCallout.mesh.position.set(u,.78,2.15),this.winnerCallout.mesh.rotation.y=-Math.PI*.5,this.winnerCallout.mesh.visible=!1,e.add(this.winnerCallout.mesh),this.disposables.push(this.winnerCallout.mesh.geometry,this.winnerCallout.texture,this.winnerCallout.mesh.material),this.scene.add(e),this.disposables.push(n,s,a,o,c,h,d,f,p,g,v)}buildPrimaryWavefieldSurface(){let e=new an(Bt,en,192,128);e.rotateX(-Math.PI*.5);let t=new xt({transparent:!0,depthWrite:!0,side:Nt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uKDiff:this.sharedUniforms.uKDiff,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase,uCatchmentPsi:this.sharedUniforms.uCatchmentPsi},vertexShader:`
        ${ln}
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
            clamp((position.x / ${Bt.toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${en.toFixed(4)}) + 0.5, 0.0, 1.0)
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
            -hx / (2.0 * epsX * ${Bt.toFixed(4)}),
            1.0,
            -hz / (2.0 * epsZ * ${en.toFixed(4)})
          ));

          vec4 wp = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * nObj);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${ln}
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
      `}),n=new lt(e,t);n.renderOrder=3,this.scene.add(n),this.disposables.push(e,t)}buildGhostIncoherentVeil(){let a=new Float32Array(35328),o=new Float32Array(5888*2*2),l=0,c=0;for(let p=0;p<32;p++){let g=p/31,v=(g-.5)*en;for(let m=0;m<96;m++){let u=m/96,b=(m+1)/96;a[l++]=(u-.5)*Bt,a[l++]=0,a[l++]=v,o[c++]=u,o[c++]=g,a[l++]=(b-.5)*Bt,a[l++]=0,a[l++]=v,o[c++]=b,o[c++]=g}}for(let p=0;p<44;p++){let g=p/43,v=(g-.5)*Bt;for(let m=0;m<64;m++){let u=m/64,b=(m+1)/64;a[l++]=v,a[l++]=0,a[l++]=(u-.5)*en,o[c++]=g,o[c++]=u,a[l++]=v,a[l++]=0,a[l++]=(b-.5)*en,o[c++]=g,o[c++]=b}}let h=new vt;h.setAttribute("position",new at(a,3)),h.setAttribute("aFieldUv",new at(o,2));let d=new xt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${ln}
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
      `}),f=new Mn(h,d);return f.renderOrder=6,this.scene.add(f),this.disposables.push(h,d),f}buildPockelsExplodedLayer(){let e=new Ht,t=new an(cn*.96,En*.96,1,1);t.rotateX(-Math.PI*.5);let n=new xt({transparent:!0,depthWrite:!1,side:Nt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uMaskVis:this.sharedUniforms.uMaskVis,uWeightGamma:this.sharedUniforms.uWeightGamma,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec2 vFieldUv;
        void main() {
          vFieldUv = vec2(
            clamp((position.x / ${(cn*.96).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(En*.96).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        ${ln}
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
      `}),s=new lt(t,n);s.renderOrder=7,e.add(s);let r=cn*.48,a=En*.48,o=new vt().setFromPoints([new H(-r,.005,-a),new H(r,.005,-a),new H(r,.005,a),new H(-r,.005,a)]),l=new _n({color:3462041,transparent:!0,opacity:0}),c=new Ss(o,l);c.renderOrder=8,e.add(c);let h=6,d=8,f=h*d,p=new Float32Array(f*2*3),g=new Float32Array(f*2*2),v=new Float32Array(f*2),m=0,u=0,b=0;for(let We=0;We<d;We++){let L=(We+.5)/d,it=(L-.5)*(En*.88);for(let ne=0;ne<h;ne++){let ce=(ne+.5)/h,Q=(ce-.5)*(cn*.86);p[m++]=Q,p[m++]=1,p[m++]=it,g[u++]=ce,g[u++]=L,v[b++]=1,p[m++]=Q,p[m++]=0,p[m++]=it,g[u++]=ce,g[u++]=L,v[b++]=0}}let _=new vt;_.setAttribute("position",new at(p,3)),_.setAttribute("aFieldUv",new at(g,2)),_.setAttribute("aEnd",new at(v,1));let x=new xt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uMaskVis:this.sharedUniforms.uMaskVis,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase},vertexShader:`
        ${ln}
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
      `}),R=new Mn(_,x);R.renderOrder=6,e.add(R);let C=8,w=10,P=C*w,S=new Float32Array(P*6*3),y=new Float32Array(P*6*2),I=new Float32Array(P*6*2),O=[[0,0,1,0],[1,0,.68,.24],[1,0,.68,-.24]],F=0,N=0,z=0;for(let We=0;We<w;We++){let L=(We+.5)/w,it=(L-.5)*(en*.88);for(let ne=0;ne<C;ne++){let ce=(ne+.5)/C,Q=(ce-.5)*(Bt*.86);for(let[ve,se,T,M]of O)S[F++]=Q,S[F++]=0,S[F++]=it,y[N++]=ce,y[N++]=L,I[z++]=ve,I[z++]=se,S[F++]=Q,S[F++]=0,S[F++]=it,y[N++]=ce,y[N++]=L,I[z++]=T,I[z++]=M}}let U=new vt;U.setAttribute("position",new at(S,3)),U.setAttribute("aFieldUv",new at(y,2)),U.setAttribute("aLocal",new at(I,2));let G=new xt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY},vertexShader:`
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
      `}),D=new Mn(U,G);D.renderOrder=8,e.add(D);let A=cn*.5+.34,re=2.75,ue=new vt().setFromPoints([new H(A+.02,-Un,-En*.5),new H(A+.02,-Un,En*.5),new H(A+.02,-Un+re,En*.5),new H(A+.02,-Un+re,-En*.5)]),de=new _n({color:6583435,transparent:!0,opacity:.18,depthTest:!0}),Te=new Ss(ue,de);Te.renderOrder=1,this.scene.add(Te);let Y=bc(920,204,4.45,.99,24,fn);Y.mesh.position.set(A,2.02,-.55),Y.mesh.rotation.y=-Math.PI*.5,Y.mesh.visible=!1,Hu(Y,"image",!1),this.scene.add(Y.mesh);let Z=new Float32Array(6),le=new vt,he=new at(Z,3);le.setAttribute("position",he);let we=new _n({color:3462041,transparent:!0,opacity:.72,depthTest:!0}),He=new Pn(le,we);He.renderOrder=23,He.visible=!1,this.scene.add(He);let ye=new Cs(.058,12,12),Ge=new It({color:3462041,transparent:!0,opacity:.9,depthTest:!0}),Oe=new lt(ye,Ge);return Oe.renderOrder=23,Oe.visible=!1,this.scene.add(Oe),this.scene.add(e),this.disposables.push(t,n,o,l,_,x,U,G,ue,de,Y.mesh.geometry,Y.texture,Y.mesh.material,le,we,ye,Ge),{group:e,plane:s,border:c,beams:R,forceArrows:D,callout:Y,stemLine:He,stemPosAttr:he,anchorDot:Oe}}buildPoyntingFluxLayer(){let e=new Ht,t=zo*Sc*2,n=new at(new Float32Array(t*3),3),s=new at(new Float32Array(t*2),2),r=new at(new Float32Array(t),1),a=new at(new Float32Array(t),1),o=new at(new Float32Array(t),1);n.setUsage(Gi),s.setUsage(Gi),r.setUsage(Gi),a.setUsage(Gi),o.setUsage(Gi);let l=new vt;l.setAttribute("position",n),l.setAttribute("aFieldUv",s),l.setAttribute("aKappa",r),l.setAttribute("aCatchment",a),l.setAttribute("aInten",o),l.setDrawRange(0,0);let c=new xt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${ln}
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
      `}),h=new Mn(l,c);return h.renderOrder=9,h.frustumCulled=!1,e.add(h),this.scene.add(e),this.disposables.push(l,c),{group:e,lines:h,posAttr:n,uvAttr:s,kappaAttr:r,catchAttr:a,intenAttr:o}}buildMetrologyCrossSections(){let e=new Ht,t=[{zNorm:.015,color:new tt(16478597)},{zNorm:.5,color:new tt(3462041)},{zNorm:.985,color:new tt(3718648)}],n=160,s=Bt;for(let r of t){let a=(r.zNorm-.5)*en,o=new an(s,1,n,1);o.translate(0,.5,a);let l=new xt({transparent:!0,depthWrite:!1,side:Nt,blending:Sn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${ln}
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
        `}),c=new lt(o,l);c.renderOrder=8,e.add(c);let h=new Float32Array((n+1)*3);for(let g=0;g<=n;g++)h[g*3]=(g/n-.5)*s,h[g*3+1]=0,h[g*3+2]=a;let d=new vt;d.setAttribute("position",new at(h,3));let f=new xt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${ln}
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
        `}),p=new Pn(d,f);p.renderOrder=10,e.add(p),this.disposables.push(o,l,d,f)}return this.scene.add(e),e}buildRidgelineSlices(){let e=new Ht,t=64,n=128,s=Bt,r=en,a=(n+1)*2,o=new Float32Array(t*a*3),l=new Float32Array(t*a*2),c=new Float32Array(t*a),h=[];for(let C=0;C<t;C++){let w=C/(t-1),P=(w-.5)*r,S=C*a;for(let y=0;y<=n;y++){let I=y/n,O=(I-.5)*s,F=S+y*2;o[F*3]=O,o[F*3+1]=0,o[F*3+2]=P,l[F*2]=I,l[F*2+1]=w,c[F]=0;let N=F+1;if(o[N*3]=O,o[N*3+1]=1,o[N*3+2]=P,l[N*2]=I,l[N*2+1]=w,c[N]=1,y<n){let z=S+(y+1)*2,U=z+1;h.push(F,z,U,F,U,N)}}}let d=new vt;d.setAttribute("position",new at(o,3)),d.setAttribute("aFieldUv",new at(l,2)),d.setAttribute("aTop",new at(c,1)),d.setIndex(h);let f=new xt({transparent:!0,depthWrite:!0,side:Nt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${ln}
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
      `}),p=new lt(d,f);p.renderOrder=4,e.add(p);let g=t*n*2,v=new Float32Array(g*3),m=new Float32Array(g*2),u=0,b=0;for(let C=0;C<t;C++){let w=C/(t-1),P=(w-.5)*r;for(let S=0;S<n;S++){let y=S/n,I=(S+1)/n;v[u++]=(y-.5)*s,v[u++]=0,v[u++]=P,m[b++]=y,m[b++]=w,v[u++]=(I-.5)*s,v[u++]=0,v[u++]=P,m[b++]=I,m[b++]=w}}let _=new vt;_.setAttribute("position",new at(v,3)),_.setAttribute("aFieldUv",new at(m,2));let x=new xt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${ln}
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
      `}),R=new Mn(_,x);return R.renderOrder=5,e.add(R),this.scene.add(e),this.disposables.push(d,f,_,x),e}buildLaserScanPlane(){let e=new Ht,t=cn*1.01,n=1.24,s=new an(t,n,1,1);s.translate(0,n*.5-.12,0);let r=new xt({transparent:!0,depthWrite:!1,side:Nt,blending:Sn,uniforms:{uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2},vertexShader:`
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
      `}),a=new lt(s,r);a.renderOrder=10,e.add(a);let o=192,l=new an(Bt,1,o,1);l.translate(0,.5,0);let c=new xt({transparent:!0,depthWrite:!1,side:Nt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${ln}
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
          float u = clamp((position.x / ${Bt.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),h=new lt(l,c);h.renderOrder=11,e.add(h);let d=new Float32Array((o+1)*3);for(let R=0;R<=o;R++)d[R*3]=(R/o-.5)*Bt,d[R*3+1]=0,d[R*3+2]=0;let f=new vt;f.setAttribute("position",new at(d,3));let p=new xt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${ln}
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
          float u = clamp((position.x / ${Bt.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),g=new Pn(f,p);g.renderOrder=12,e.add(g);let v=new vt;v.setAttribute("position",new at(new Float32Array(d),3));let m=new xt({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${ln}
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
          float u = clamp((position.x / ${Bt.toFixed(4)}) + 0.5, 0.0, 1.0);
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
      `}),u=new Pn(v,m);u.renderOrder=12,e.add(u);let b=new vt().setFromPoints([new H(-cn*.48,0,0),new H(cn*.48,0,0)]),_=new _n({color:7268279,transparent:!0,opacity:0}),x=new Pn(b,_);return x.renderOrder=12,e.add(x),this.scene.add(e),this.disposables.push(s,r,l,c,f,p,v,m,b,_),{group:e,upperLine:x}}resize(e,t,n){if(this.destroyed)return;let s=e,r=t;if(s===void 0||r===void 0){let h=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=h.width||this.canvas.width||1280,r=h.height||this.canvas.height||720}let a=Math.max(1,Math.round(s)),o=Math.max(1,Math.round(r)),l=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2);this.renderer.setPixelRatio(l),this.renderer.setSize(a,o,!1),this.camera.aspect=a/o,this.camera.updateProjectionMatrix()}render(e,t){if(this.destroyed)return;this.lastRenderState=e;let[n,s,r,a,o,l]=V0(e.stageProgress),c=dt(e.scanZ,0,1),h=dt(e.weightGamma,0,1),d=dt(e.incoherentCompare,0,1);this.sharedUniforms.uW0.value=n,this.sharedUniforms.uW1.value=s,this.sharedUniforms.uW2.value=r,this.sharedUniforms.uW3.value=a,this.sharedUniforms.uW4.value=o,this.sharedUniforms.uW5.value=l,this.sharedUniforms.uScanZ.value=c,this.sharedUniforms.uOpticalPhase.value=e.opticalPhase,this.sharedUniforms.uWeightGamma.value=h,this.sharedUniforms.uIncoherentMix.value=d,this.ghostVeilLines.visible=a>.01||s>.05||d>.02;let f=h>=.5,p=Math.max(r,h*.36),g=r>.01?1.36+(k0-1.36)*r:1.36;this.sharedUniforms.uPockelsY.value=g,this.sharedUniforms.uMaskVis.value=p,this.pockelsGroup.visible=p>.01,this.pockelsPlaneMesh.position.y=g,this.pockelsBorder.position.y=g;let v=this.pockelsBorder.material;v.opacity=dt(r*(.3+.52*h)+(1-r)*h*.38,0,.85),v.color.setHex(h>.25?3462041:6333946),this.pockelsBeams.visible=p>.02&&h>.02,this.pockelsForceArrows.visible=r>.015&&h>.02;let m=this.currentMeta,u=cn*.5+.34;if(m&&!this.ambientCleanMode){let A=m.modality.kind;if(Hu(this.weightMaskCallout,A,f),this.weightMaskCallout.mesh.visible=!0,f){let ue=cn*.48,de=this.weightMaskStemPosAttr.array;de[0]=ue,de[1]=g,de[2]=-.55,de[3]=u-.02,de[4]=1.54,de[5]=-.55,this.weightMaskStemPosAttr.needsUpdate=!0,this.weightMaskStemLine.visible=!0,this.weightMaskAnchorDot.position.set(ue,g,-.55),this.weightMaskAnchorDot.visible=!0}else this.weightMaskStemLine.visible=!1,this.weightMaskAnchorDot.visible=!1}else this.weightMaskCallout.mesh.visible=!1,this.weightMaskStemLine.visible=!1,this.weightMaskAnchorDot.visible=!1;this.poyntingGroup.visible=n>.01||o>.01||l>.01,this.crossSectionGroup.visible=o>.01,this.ridgelineGroup.visible=l>.01;let b=(c-.5)*en;this.scanPlaneGroup.position.z=b,this.scanUpperLine.position.y=g+.02,this.scanUpperLine.material.opacity=r*(.35+.57*h);let _=this.currentInputVector;for(let A=0;A<Mi;A++){let re=dt(e.slitAlpha[A]??0,0,1),ue=_[A]??0,de=re*Math.min(1.5,Math.abs(ue)),Te=ue>=0,Y=re<.02?1976635:Te?3718648:16486972,Z=Te?3718648:16478597,le=re<.02?1978445:Te?3044790:11817737,he=.52+de*.92;this.inputCores[A].scale.setScalar(he);let we=this.inputCores[A].material;we.color.setHex(Y),we.opacity=re<.02?.22:dt(.4+de*.6,.25,1),this.inputCollars[A].material.color.setHex(le);let ye=this.inputStreaks[A].material;ye.color.setHex(Z),ye.opacity=re<.02?0:dt((.12+de*.44)*(.72+.28*(n+s)),0,.72),this.inputTagLabels[A]&&(this.inputTagLabels[A].sprite.visible=!this.ambientCleanMode,this.ambientCleanMode||Ou(this.inputTagLabels[A],A,re<.02?"off":Te?"pos":"neg"))}let x=this.currentComposed,R=this.currentMeta,C=Math.max(R?.refs.pRef??1,1e-9),w=.34+o*.36+l*1.18,P=-Un+.19,S=0,y=0,I=-1,O=0,F=1/0,N=this.lastDispPowers;for(let A=0;A<Mi;A++){let re=x?x.coherentPowers[A]:0,ue=x?x.incoherentPowers[A]:0,de=re*(1-d)+ue*d;N[A]=de,S+=de,de>I&&(I=de,y=A),de<F&&(F=de,O=A)}this.lastTotalDispP=S,this.lastDispWinnerIdx=y,this.lastDispDarkestIdx=O;let z=S>1e-9?I/S:0;for(let A=0;A<Mi;A++){let re=x?x.incoherentPowers[A]:0,ue=N[A],de=dt(ue/C,0,2.2),Te=dt(re/C,0,2.2),Y=I>1e-9?dt(ue/I,0,1):0,Z=x!==null&&A===y&&ue>1e-6,le=x!==null&&S>1e-6&&(A===O||Y<.06),he=this.hoveredKind==="output"&&this.hoveredIndex===A,we=Math.max(.035,de*w),He=Math.max(.035,Te*w);this.detectorPillars[A].scale.set(1,we,1),this.detectorCaps[A].position.y=P+we+.022,this.detectorHalos[A].scale.set(1,we,1);let ye=this.detectorPillars[A].material;Z?(ye.color.setHex(3718648),ye.opacity=.96):le?(ye.color.setHex(1450035),ye.opacity=he?.55:.3):(ye.color.setHex(2845872),ye.opacity=dt(.32+Y*.52+(he?.16:0),.3,.9));let Ge=this.detectorCaps[A].material;Ge.color.setHex(he?16317180:Z?14742270:le?3359061:8246268),Ge.opacity=he?1:Z?.98:le?.38:dt(.42+Y*.45,.4,.9);let Oe=this.detectorHalos[A].material;Oe.color.setHex(he?14742270:3718648),Oe.opacity=he?.32:Z?.24+l*.24:.02+Y*.06;let We=re>1e-6;this.detectorGhostBoxes[A].visible=We,this.detectorGhostEdges[A].visible=We,this.detectorGhostBoxes[A].scale.set(1,He,1),this.detectorGhostEdges[A].scale.set(1,He,1);let L=this.detectorGhostBoxes[A].material,it=this.detectorGhostEdges[A].material,ne=.32+a*.35+o*.28+l*.68;if(L.opacity=.06*ne,it.opacity=dt(.42*ne,.14,.65),it.color.setHex(13358561),this.detectorLabels[A]&&(this.detectorLabels[A].mesh.visible=!this.ambientCleanMode,!this.ambientCleanMode)){let ce=R?.outputLabels[A]??String(A),Q=Z?"brightest":le?"darkest":"normal";Bu(this.detectorLabels[A],X0(ce),Q,he)}}if(x&&R&&S>1e-6&&!this.ambientCleanMode){let A=R.outputLabels[y]??String(y),re=e.weightGamma<.5?"blank":d<.5&&z>=.35?"locked":"flat";q0(this.winnerCallout,A,z*100,re),this.winnerCallout.mesh.visible=!0}else this.winnerCallout.mesh.visible=!1;let U=t??G0(e.stageProgress,e.orbitYawOffset??0,e.orbitPitchOffset??0),G=dt(1.42/Math.max(.82,this.camera.aspect),1,1.24),D=U.fov*G;Math.abs(this.camera.fov-D)>.02&&(this.camera.fov=D,this.camera.updateProjectionMatrix()),this.camera.position.set(U.eye[0],U.eye[1],U.eye[2]),this.camera.lookAt(U.target[0],U.target[1],U.target[2]),this.renderer.render(this.scene,this.camera)}setHoveredTarget(e,t){this.hoveredKind=e,this.hoveredIndex=t}setAmbientCleanMode(e){this.ambientCleanMode=e}pickHoverTarget(e,t){if(this.destroyed||!this.currentMeta)return null;let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);let s=[...this.detectorHitMeshes,...this.inputHitMeshes],r=this.raycaster.intersectObjects(s,!1);if(r.length===0)return null;let a=r[0].object.userData,o=a.hoverIndex??-1;if(o<0||o>=Mi)return null;let l=this.currentMeta,c=this.lastRenderState,h=(c?.weightGamma??0)>=.5,d=(c?.incoherentCompare??0)>=.5;if(a.hoverKind==="output"){let m=l.outputLabels[o]??String(o),u=this.lastDispPowers[o]??0,b=this.lastTotalDispP>1e-9?u/this.lastTotalDispP*100:0,_=b>=99.95?"99.9%":b<.1&&b>0?"<0.1%":`${b.toFixed(1)}%`,x=this.lastTotalDispP>1e-6&&o===this.lastDispWinnerIdx,R=this.lastTotalDispP>1e-6&&(o===this.lastDispDarkestIdx||b<1);return x&&h&&!d&&b>=35?{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:"MOST LIGHT \xB7 PREDICTION",metric:`${_} of output light hitting this sensor`,description:"Constructive wave interference concentrates the most light here \u2014 the brightest sensor becomes the model prediction.",tone:"brightest"}:x?{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:h?"PEAK LIGHT (FLAT)":"HIGHEST RAW LIGHT (\u03B3=0)",metric:`${_} of output light hitting this sensor`,description:h?"Highest light share right now, but without full coherent multi-slit interference it does not lock sharply.":"Plain unprogrammed LiNbO\u2083 (\u03B3=0) has no AI weight mask yet \u2014 light spreads broadly across sensors.",tone:"brightest"}:R?{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:"LEAST LIGHT \xB7 CANCELLED",metric:`${_} of output light hitting this sensor`,description:"Out-of-phase waves cancel destructively here so almost no light reaches this photodiode.",tone:"darkest"}:{kind:"output",index:o,title:`Output Sensor "${m}"`,badge:"LOW LIGHT",metric:`${_} of output light hitting this sensor`,description:"Partial wave intensity hitting this detector \u2014 dimmer than the winning prediction sensor.",tone:"normal"}}let f=c?.slitAlpha[o]??0,p=this.currentInputVector[o]??0,g=p>=0,v=l.inputLabels[o]??`Slit S${o+1}`;return f<.02?{kind:"input",index:o,title:`Input Slit S${o+1} (${v})`,badge:"SLIT OFF",metric:`Encoded value ${p>=0?"+":""}${p.toFixed(2)}`,description:`Currently muted. Press key ${o+1} or click S${o+1} in the console to fire this slit.`,tone:"off"}:{kind:"input",index:o,title:`Input Slit S${o+1} (${v})`,badge:g?"POSITIVE PHASE (+)":"NEGATIVE PHASE (\u2212, \u03C0 SHIFT)",metric:`Amplitude ${p>=0?"+":""}${p.toFixed(2)} \xB7 ${(f*100).toFixed(0)}% open`,description:g?"Coherent 1550 nm input wave injected at 0 rad phase into the LiNbO\u2083 crystal.":"Coherent 1550 nm input wave injected with a \u03C0-radian phase flip for optical subtraction.",tone:g?"pos":"neg"}}destroy(){if(!this.destroyed){this.destroyed=!0,this.t0Tex.dispose(),this.t1Tex.dispose();for(let e of this.disposables)e.dispose();this.disposables.length=0,this.renderer.dispose()}}dispose(){this.destroy()}};var Y0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77];function Ct(i,e,t,n,s,r,a,o,l,c){return{x:n+(i-.5)*r+(e-.5)*o,y:s+(i-.5)*a+(e-.5)*l-t*c}}var Wo=class{constructor(e,t){this.kind="canvas2d";this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=Y0;this.cachedPolylines=[];this.width=760;this.height=460;this.dpr=1;let n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.canvas=e,this.ctx=n,t&&(this.channelX=t.channelX)}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.channelX=s.channelX),this.cachedPolylines=Dr(e,20)}resize(e,t,n){let s=e,r=t;if(s===void 0||r===void 0){let o=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=o.width||this.canvas.width||760,r=o.height||this.canvas.height||460}this.dpr=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2),this.width=Math.max(240,Math.round(s)),this.height=Math.max(180,Math.round(r)),this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr)}sampleField(e,t,n,s){let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e,c=Math.min(r-1,Math.max(0,Math.round(n*(r-1)))),d=Math.min(a-1,Math.max(0,Math.round(s*(a-1))))*r+c<<2,f=o[d],p=o[d+1],g=f*f+p*p,v=Math.max(0,o[d+2]),m=Math.max(0,o[d+3]),u=g-v,b=1e-4*t,_=u>0?dt(u/Math.max(m*m-v,b),0,1):0,x=u<0?dt(-u/Math.max(v,b),0,1):0;return{cohNorm:dt(g/t,0,2.2),incNorm:dt(v/t,0,2.2),interfNorm:_-x,dnScaled:l[d+3]}}render(e,t){let n=this.ctx,s=this.currentComposed,r=this.currentMeta,a=dt(Math.round(e.stageProgress),0,5),o=dt(e.scanZ,0,1),l=dt(e.weightGamma,0,1),c=dt(e.incoherentCompare,0,1),h=Math.max(r?.refs.iRef??1,1e-6),d=Math.max(r?.refs.pRef??1,1e-9),f=760,p=460;n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.fillStyle="#070b14",n.fillRect(0,0,this.width,this.height);let g=Math.min(this.width/f,this.height/p),v=(this.width-f*g)*.5,m=(this.height-p*g)*.5;n.translate(v,m),n.scale(g,g),n.strokeStyle="rgba(148, 184, 224, 0.045)",n.lineWidth=1,n.beginPath();for(let U=32;U<f;U+=32)n.moveTo(U,0),n.lineTo(U,p);for(let U=32;U<p;U+=32)n.moveTo(0,U),n.lineTo(f,U);n.stroke();let u=380,b=a===2?302:258,_=310,x=-78,R=290,C=122,w=a===2?68:92,P=Ct(0,0,0,u,b,_,x,R,C,1),S=Ct(1,0,0,u,b,_,x,R,C,1),y=Ct(1,1,0,u,b,_,x,R,C,1),I=Ct(0,1,0,u,b,_,x,R,C,1),O=26;n.fillStyle="rgba(12, 22, 42, 0.92)",n.beginPath(),n.moveTo(P.x,P.y),n.lineTo(I.x,I.y),n.lineTo(I.x,I.y+O),n.lineTo(P.x,P.y+O),n.closePath(),n.fill(),n.fillStyle="rgba(9, 16, 32, 0.95)",n.beginPath(),n.moveTo(I.x,I.y),n.lineTo(y.x,y.y),n.lineTo(y.x,y.y+O),n.lineTo(I.x,I.y+O),n.closePath(),n.fill(),n.fillStyle="rgba(13, 24, 46, 0.86)",n.beginPath(),n.moveTo(P.x,P.y),n.lineTo(S.x,S.y),n.lineTo(y.x,y.y),n.lineTo(I.x,I.y),n.closePath(),n.fill();for(let U=0;U<8;U++){let G=dt(e.slitAlpha[U]??0,0,1),D=this.currentInputVector[U]??0,A=((this.channelX[U]??0)+1)*.5,re=Ct(A,-.02,0,u,b,_,x,R,C,1),ue=D>=0,de=2.6+G*Math.min(1.3,Math.abs(D))*3.4;n.beginPath(),n.arc(re.x,re.y,de,0,Math.PI*2),G<.02?n.fillStyle="rgba(51, 65, 85, 0.45)":n.fillStyle=ue?`rgba(56, 189, 248, ${(.45+.55*G).toFixed(2)})`:`rgba(251, 146, 60, ${(.45+.55*G).toFixed(2)})`,n.fill()}if(!s){n.restore();return}let F=46,N=64;for(let U=0;U<F;U++){let G=U/(F-1),D=Ct(0,G,0,u,b,_,x,R,C,w),A=Ct(1,G,0,u,b,_,x,R,C,w);n.beginPath();for(let de=0;de<N;de++){let Te=de/(N-1),Y=this.sampleField(s,h,Te,G),Z=Y.cohNorm*(1-c)+Y.incNorm*c,le=Ct(Te,G,Z,u,b,_,x,R,C,w);de===0?n.moveTo(le.x,le.y):n.lineTo(le.x,le.y)}if(n.lineTo(A.x,A.y),n.lineTo(D.x,D.y),n.closePath(),n.fillStyle="rgba(8, 14, 27, 0.84)",n.fill(),(a===3||c>.05)&&U%3===0){n.save(),n.setLineDash([3,3]),n.beginPath();for(let de=0;de<N;de++){let Te=de/(N-1),Y=this.sampleField(s,h,Te,G),Z=Ct(Te,G,Y.incNorm,u,b,_,x,R,C,w);de===0?n.moveTo(Z.x,Z.y):n.lineTo(Z.x,Z.y)}n.strokeStyle="rgba(203, 213, 225, 0.34)",n.lineWidth=.9,n.stroke(),n.restore()}let re=(a===1||a===3||a===5)&&c<.85,ue=U===0||U===F-1;for(let de=0;de<N-1;de++){let Te=de/(N-1),Y=(de+1)/(N-1),Z=this.sampleField(s,h,Te,G),le=this.sampleField(s,h,Y,G),he=Z.cohNorm*(1-c)+Z.incNorm*c,we=le.cohNorm*(1-c)+le.incNorm*c,He=Ct(Te,G,he,u,b,_,x,R,C,w),ye=Ct(Y,G,we,u,b,_,x,R,C,w),Ge=(Z.interfNorm+le.interfNorm)*.5*(1-c),Oe;ue?Oe="#e0f2fe":re&&Ge>.12?Oe=`rgba(56, 205, 252, ${(.42+.55*Ge).toFixed(2)})`:re&&Ge<-.12?Oe=`rgba(248, 104, 134, ${(.38+.5*-Ge).toFixed(2)})`:Oe=`rgba(74, 147, 212, ${(.28+.62*G).toFixed(2)})`,n.beginPath(),n.moveTo(He.x,He.y),n.lineTo(ye.x,ye.y),n.strokeStyle=Oe,n.lineWidth=ue?1.8:1.1,n.stroke()}}if(a===0||a===4){let U=a===4?.85:.36;for(let G of this.cachedPolylines){n.beginPath();let D=Math.max(1,Math.floor(G.u.length/40)),A=!1,re=0,ue=0;for(let Te=0;Te<G.u.length;Te+=D){let Y=G.u[Te],Z=G.v[Te],le=dt(G.intensity[Te]/h,0,2.2),he=Ct(Y,Z,le,u,b,_,x,R,C,w);A?n.lineTo(he.x,he.y-2):(n.moveTo(he.x,he.y-2),A=!0),re+=G.kappa[Te],ue++}let de=ue>0?re/ue:0;G.inWinnerCatchment&&a===4?(n.strokeStyle=`rgba(224, 248, 255, ${U.toFixed(2)})`,n.lineWidth=1.6):de>=0?(n.strokeStyle=`rgba(103, 232, 249, ${(U*.78).toFixed(2)})`,n.lineWidth=1.05):(n.strokeStyle=`rgba(59, 130, 246, ${(U*.72).toFixed(2)})`,n.lineWidth=1),n.stroke()}}if(a===2){if(l>.02){n.save(),n.strokeStyle=`rgba(52, 211, 153, ${(.36*l).toFixed(2)})`,n.setLineDash([3,4]),n.lineWidth=1;for(let ue=.14;ue<=.88;ue+=.24)for(let de=.14;de<=.88;de+=.24){let Te=Ct(ue,de,0,u,148,_,x,R,C,1),Y=Ct(ue,de,0,u,b,_,x,R,C,1);n.beginPath(),n.moveTo(Te.x,Te.y),n.lineTo(Y.x,Y.y),n.stroke()}n.restore()}let G=Ct(0,0,0,u,148,_,x,R,C,1),D=Ct(1,0,0,u,148,_,x,R,C,1),A=Ct(1,1,0,u,148,_,x,R,C,1),re=Ct(0,1,0,u,148,_,x,R,C,1);n.fillStyle=`rgba(12, 34, 30, ${(.22+.52*l).toFixed(2)})`,n.strokeStyle=l>.25?`rgba(52, 211, 153, ${(.3+.45*l).toFixed(2)})`:"rgba(96, 165, 250, 0.42)",n.lineWidth=1.4,n.beginPath(),n.moveTo(G.x,G.y),n.lineTo(D.x,D.y),n.lineTo(A.x,A.y),n.lineTo(re.x,re.y),n.closePath(),n.fill(),n.stroke()}{let U=new Array(N),G=new Array(N);for(let D=0;D<N;D++){let A=D/(N-1),re=this.sampleField(s,h,A,o);U[D]=Ct(A,o,re.cohNorm,u,b,_,x,R,C,w),G[D]=Ct(A,o,re.incNorm,u,b,_,x,R,C,w)}for(let D=0;D<N-1;D++){let A=U[D].y+U[D+1].y<G[D].y+G[D+1].y;n.beginPath(),n.moveTo(U[D].x,U[D].y),n.lineTo(U[D+1].x,U[D+1].y),n.lineTo(G[D+1].x,G[D+1].y),n.lineTo(G[D].x,G[D].y),n.closePath(),n.fillStyle=A?"rgba(56, 189, 248, 0.28)":"rgba(251, 113, 133, 0.30)",n.fill()}n.save(),n.setLineDash([4,4]),n.beginPath();for(let D=0;D<N;D++)D===0?n.moveTo(G[D].x,G[D].y):n.lineTo(G[D].x,G[D].y);n.strokeStyle="rgba(226, 232, 240, 0.78)",n.lineWidth=1.4,n.stroke(),n.restore(),n.beginPath();for(let D=0;D<N;D++)D===0?n.moveTo(U[D].x,U[D].y):n.lineTo(U[D].x,U[D].y);n.strokeStyle="#bae6fd",n.lineWidth=2.1,n.stroke()}let z=a===5?92:a===4?52:34;for(let U=0;U<8;U++){let G=((this.channelX[U]??0)+1)*.5,D=Ct(G,1.05,0,u,b,_,x,R,C,1),A=s.coherentPowers[U],re=s.incoherentPowers[U],ue=A*(1-c)+re*c,de=Math.max(3,dt(ue/d,0,2.2)*z),Te=Math.max(3,dt(re/d,0,2.2)*z),Y=U===s.winnerIndex&&A>1e-6,Z=U===s.cancelledIndex&&re>1e-6&&A<.65*re,le=11;n.fillStyle=Y?"rgba(56, 189, 248, 0.92)":Z?"rgba(190, 60, 98, 0.75)":"rgba(46, 117, 182, 0.65)",n.fillRect(D.x-le*.5,D.y-de,le,de),re>1e-6&&(n.strokeStyle=Z?"rgba(253, 164, 175, 0.78)":"rgba(203, 213, 225, 0.68)",n.lineWidth=1.1,n.strokeRect(D.x-15*.5,D.y-Te,15,Te));let he=r?.outputLabels[U]??String(U),we=he.includes(" ")&&he.endsWith("Hz")?he.split(" ")[0]:he;if(n.font=Y?'700 10px "JetBrains Mono", monospace':'500 9px "JetBrains Mono", monospace',n.textAlign="center",n.fillStyle=Y?"#38bdf8":Z?"#fda4af":"#94a3b8",n.fillText(we,D.x,D.y+14),Y){let He=s.coherentPowers.reduce((Ge,Oe)=>Ge+Oe,0),ye=He>1e-9?(A/He*100).toFixed(1):"0.0";n.font='700 10px "JetBrains Mono", monospace',n.fillStyle="#e0f2fe",n.fillText(`PRED: ${he} (${ye}%)`,D.x,D.y-de-8)}}n.strokeStyle="rgba(147, 197, 253, 0.45)",n.lineWidth=1.25,n.beginPath(),n.moveTo(P.x,P.y),n.lineTo(S.x,S.y),n.lineTo(y.x,y.y),n.lineTo(I.x,I.y),n.closePath(),n.stroke(),n.restore()}destroy(){this.cachedPolylines=[]}dispose(){this.destroy()}};var Z0="http://www.w3.org/2000/svg";function hn(i,e){let t=document.createElementNS(Z0,i);for(let[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function Si(i){let e=i*100;return e<.05?"0%":e<1?"<1%":e<10?`${e.toFixed(1)}%`:`${Math.round(e)}%`}function K0(i){return!Number.isFinite(i)||i<=0?"0.0\xD7":i>=100?`${Math.round(i)}\xD7`:`${i.toFixed(1)}\xD7`}var Xo=class{constructor(e,t,n){this.modalityPresetButtons=[];this.modalitySlitElements=[];this.modalityAudioBands=[];this.modalityLlmBlankEl=null;this.slitButtons=[];this.slitFillBars=[];this.slitPolarityEls=[];this.slitAlphaBars=[];this.matrixColHeaders=[];this.matrixCells=[];this.logitRows=[];this.logitLabels=[];this.logitCohFills=[];this.logitIncOutlines=[];this.logitRefTicks=[];this.logitValues=[];this.lastModalityKey="";this.lastMatrixScenarioKey="";this.lastActiveScanCol=-1;this.lastComposedRef=null;this.lastSlitMaskKey="";this.lastIncohHeld=!1;this.lastRenderedIncohMode=!1;this.lastRenderedGammaBucket=-1;this.lastGammaOn=-1;this.lastRampPlaying=!1;this.lastRampOrder="";this.cleanupFns=[];this.els=e,this.physics=t,this.callbacks=n;let s=e.railContainer;s.innerHTML="";let r=document.createElement("div");r.className="ls-hud-module ls-hud-modality",r.innerHTML=`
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
    `,this.activeSlitsBadgeEl=a.querySelector('[data-role="active-slits-badge"]');let o=a.querySelector('[data-role="slit-grid"]');this.playRampBtn=a.querySelector('[data-role="play-ramp"]'),this.rampSlider=a.querySelector('[data-role="ramp-slider"]'),this.rampReadoutEl=a.querySelector('[data-role="ramp-val"]'),this.rampOrderBtn=a.querySelector('[data-role="ramp-order"]'),this.gammaToggleBtn=a.querySelector('[data-role="gamma-toggle"]'),this.gammaToggleValEl=a.querySelector('[data-role="gamma-val"]'),this.incohHoldBtn=a.querySelector('[data-role="incoh-hold"]');for(let w=0;w<8;w++){let P=document.createElement("button");P.type="button",P.className="ls-slit-chip",P.setAttribute("role","switch"),P.setAttribute("aria-checked","false"),P.setAttribute("aria-label",`Toggle Slit S${w+1} (double-click to solo)`),P.dataset.slit=String(w);let S=document.createElement("span");S.className="ls-slit-fill",S.setAttribute("aria-hidden","true");let y=document.createElement("span");y.className="ls-slit-pol",y.textContent="+";let I=document.createElement("span");I.className="ls-slit-lbl",I.textContent=`S${w+1}`;let O=document.createElement("span");O.className="ls-slit-alpha",O.setAttribute("aria-hidden","true"),P.appendChild(S),P.appendChild(y),P.appendChild(I),P.appendChild(O),o.appendChild(P),this.slitButtons.push(P),this.slitFillBars.push(S),this.slitPolarityEls.push(y),this.slitAlphaBars.push(O);let F=0,N=!1,z=()=>{F&&(window.clearTimeout(F),F=0)},U=A=>{A.pointerType==="mouse"&&A.button!==0||(N=!1,z(),F=window.setTimeout(()=>{F=0,N=!0,this.callbacks.onSoloSlit(w)},420))},G=()=>{if(N){N=!1;return}this.callbacks.onToggleSlit(w)},D=A=>{A.preventDefault(),z(),this.callbacks.onSoloSlit(w)};P.addEventListener("pointerdown",U),P.addEventListener("pointerup",z),P.addEventListener("pointercancel",z),P.addEventListener("pointerleave",z),P.addEventListener("click",G),P.addEventListener("dblclick",D),this.cleanupFns.push(()=>{z(),P.removeEventListener("pointerdown",U),P.removeEventListener("pointerup",z),P.removeEventListener("pointercancel",z),P.removeEventListener("pointerleave",z),P.removeEventListener("click",G),P.removeEventListener("dblclick",D)})}let l=()=>this.callbacks.onTogglePlayRamp(),c=()=>{this.callbacks.onRampChange(parseFloat(this.rampSlider.value))},h=()=>this.callbacks.onToggleRampOrder(),d=()=>this.callbacks.onToggleWeightGamma(),f=w=>{w!==this.lastIncohHeld&&(this.lastIncohHeld=w,this.incohHoldBtn.classList.toggle("is-held",w),this.incohHoldBtn.setAttribute("aria-pressed",w?"true":"false"),this.callbacks.onIncoherentHoldChange(w))},p=w=>{if(!(w.pointerType==="mouse"&&w.button!==0)){try{this.incohHoldBtn.setPointerCapture(w.pointerId)}catch{}f(!0)}},g=()=>f(!1),v=w=>{(w.code==="Space"||w.code==="Enter")&&(w.preventDefault(),f(!0))},m=w=>{(w.code==="Space"||w.code==="Enter")&&(w.preventDefault(),f(!1))};this.playRampBtn.addEventListener("click",l),this.rampSlider.addEventListener("input",c),this.rampOrderBtn.addEventListener("click",h),this.gammaToggleBtn.addEventListener("click",d),this.incohHoldBtn.addEventListener("pointerdown",p),this.incohHoldBtn.addEventListener("pointerup",g),this.incohHoldBtn.addEventListener("pointercancel",g),this.incohHoldBtn.addEventListener("lostpointercapture",g),this.incohHoldBtn.addEventListener("blur",g),this.incohHoldBtn.addEventListener("keydown",v),this.incohHoldBtn.addEventListener("keyup",m),this.cleanupFns.push(()=>{this.playRampBtn.removeEventListener("click",l),this.rampSlider.removeEventListener("input",c),this.rampOrderBtn.removeEventListener("click",h),this.gammaToggleBtn.removeEventListener("click",d),this.incohHoldBtn.removeEventListener("pointerdown",p),this.incohHoldBtn.removeEventListener("pointerup",g),this.incohHoldBtn.removeEventListener("pointercancel",g),this.incohHoldBtn.removeEventListener("lostpointercapture",g),this.incohHoldBtn.removeEventListener("blur",g),this.incohHoldBtn.removeEventListener("keydown",v),this.incohHoldBtn.removeEventListener("keyup",m)});let u=document.createElement("div");u.className="ls-hud-module ls-hud-matrix",u.innerHTML=`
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
    `,this.matrixScanStageEl=u.querySelector('[data-role="scan-stage"]'),this.matrixLayerTagEl=u.querySelector('[data-role="layer-tag"]');let b=u.querySelector('[data-role="col-heads"]');this.matrixGridEl=u.querySelector('[data-role="matrix-grid"]');for(let w=0;w<8;w++){let P=document.createElement("span");P.className="ls-matrix-ch",P.textContent=`S${w+1}`,b.appendChild(P),this.matrixColHeaders.push(P)}for(let w=0;w<8;w++){let P=[];for(let S=0;S<8;S++){let y=document.createElement("span");y.className="ls-matrix-cell",this.matrixGridEl.appendChild(y),P.push(y)}this.matrixCells.push(P)}let _=document.createElement("div");_.className="ls-hud-module ls-hud-phasor",_.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">PHASOR WALK \u03A3 \u03B1\u2098x\u0302\u2098M\u2C7C\u2098</span>
        <span class="ls-hud-fidelity" data-role="phasor-gain">\u0393 1.0\xD7</span>
      </div>
      <div class="ls-phasor-pair" data-role="phasor-pair"></div>
    `,this.phasorGainBadgeEl=_.querySelector('[data-role="phasor-gain"]');let x=_.querySelector('[data-role="phasor-pair"]');this.phasorWinner=this.buildPhasorCard("WINNER (+)","is-winner"),this.phasorCancelled=this.buildPhasorCard("CANCELLED (\u2212)","is-cancelled"),x.appendChild(this.phasorWinner.labelEl.parentElement.parentElement),x.appendChild(this.phasorCancelled.labelEl.parentElement.parentElement);let R=document.createElement("div");R.className="ls-hud-module ls-hud-logits",R.innerHTML=`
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
    `,this.cosSimBadgeEl=R.querySelector('[data-role="cos-sim"]'),this.topPredictionBoxEl=R.querySelector('[data-role="top-box"]'),this.topLabelEl=R.querySelector('[data-role="top-label"]'),this.topPredictionEl=R.querySelector('[data-role="top-token"]'),this.topPeakPctEl=R.querySelector('[data-role="top-peak"]'),this.metricSlitsEl=R.querySelector('[data-role="hm-slits"]'),this.metricGainEl=R.querySelector('[data-role="hm-gain"]'),this.metricRelocatedEl=R.querySelector('[data-role="hm-reloc"]'),this.metricCosineEl=R.querySelector('[data-role="hm-cos"]');let C=R.querySelector('[data-role="logit-list"]');for(let w=0;w<8;w++){let P=document.createElement("div");P.className="ls-logit-row";let S=document.createElement("span");S.className="ls-logit-lbl",S.textContent=`y${w}`;let y=document.createElement("div");y.className="ls-logit-track";let I=document.createElement("div");I.className="ls-logit-inc",I.title="Incoherent sum P_inc / pRef";let O=document.createElement("div");O.className="ls-logit-fill";let F=document.createElement("div");F.className="ls-logit-ref",F.title="Digital reference |W x\u0302|\xB2",y.appendChild(I),y.appendChild(O),y.appendChild(F);let N=document.createElement("span");N.className="ls-logit-val",N.textContent="0%",P.appendChild(S),P.appendChild(y),P.appendChild(N),C.appendChild(P),this.logitRows.push(P),this.logitLabels.push(S),this.logitCohFills.push(O),this.logitIncOutlines.push(I),this.logitRefTicks.push(F),this.logitValues.push(N)}s.appendChild(r),s.appendChild(a),s.appendChild(u),s.appendChild(_),s.appendChild(R),this.els.pdeFooterEl&&(this.els.pdeFooterEl.textContent=this.physics.pde)}buildPhasorCard(e,t){let n=document.createElement("div");n.className=`ls-phasor-card ${t}`;let s=document.createElement("div");s.className="ls-phasor-head";let r=document.createElement("span");r.className="ls-phasor-lbl",r.textContent=e;let a=document.createElement("span");a.className="ls-phasor-mag",a.textContent="|A|=0.00",s.appendChild(r),s.appendChild(a);let o=hn("svg",{viewBox:"-1.2 -1.2 2.4 2.4",class:"ls-phasor-svg",role:"img","aria-label":`${e} complex phasor walk`});o.appendChild(hn("circle",{cx:0,cy:0,r:1,class:"ls-ph-ring"})),o.appendChild(hn("circle",{cx:0,cy:0,r:.5,class:"ls-ph-ring ls-ph-ring-inner"})),o.appendChild(hn("line",{x1:-1.12,y1:0,x2:1.12,y2:0,class:"ls-ph-axis"})),o.appendChild(hn("line",{x1:0,y1:-1.12,x2:0,y2:1.12,class:"ls-ph-axis"}));let l=[],c=[];for(let f=0;f<8;f++){let p=hn("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-step"}),g=hn("circle",{cx:0,cy:0,r:.045,class:"ls-ph-dot"});o.appendChild(p),o.appendChild(g),l.push(p),c.push(g)}let h=hn("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-resultant"}),d=hn("circle",{cx:0,cy:0,r:.085,class:"ls-ph-res-dot"});return o.appendChild(h),o.appendChild(d),n.appendChild(s),n.appendChild(o),{labelEl:r,magEl:a,stepLines:l,stepDots:c,resLine:h,resDot:d}}renderModalityCard(e,t,n,s){let r=e.modality;this.modalitySlitElements=[],this.modalityAudioBands=[],this.modalityLlmBlankEl=null,this.modalityBodyEl.innerHTML="",this.modalityPresetBarEl.innerHTML="",this.modalityPresetButtons=[],r.kind==="image"?(this.modalityKickerEl.textContent="INPUT \xB7 8\xD78 DIGIT",this.modalitySubEl.textContent="BINARY PHASE MASK",this.modalityNoteEl.textContent=r.subtitle||"",this.renderImageModality(r,t)):r.kind==="audio"?(this.modalityKickerEl.textContent="INPUT \xB7 AUDIO WAVE",this.modalitySubEl.textContent=`${(r.sampleRateHz/1e3).toFixed(1)} kHz \xB7 DCT-II`,this.modalityNoteEl.textContent=r.subtitle||"",this.renderAudioModality(r,t,n)):(this.modalityKickerEl.textContent="INPUT \xB7 LLM PROMPT",this.modalitySubEl.textContent="HADAMARD H\u2088",this.modalityNoteEl.textContent=r.subtitle||"",this.renderLlmModality(r,n,s));let a=r.presetLabels;this.modalityPresetBarEl.className=a.length>=6?"ls-preset-bar is-grid":"ls-preset-bar is-row",a.forEach((o,l)=>{let c=document.createElement("button");c.type="button",c.className=`ls-preset-btn${l===t?" is-active":""}`,c.setAttribute("aria-pressed",l===t?"true":"false"),c.textContent=o,c.addEventListener("click",()=>{this.callbacks.onSelectInputPreset(l)}),this.modalityPresetBarEl.appendChild(c),this.modalityPresetButtons.push(c)})}renderImageModality(e,t){let n=Le(t,0,Math.max(0,e.glyphs.length-1)),s=e.glyphs[n]??[],r=document.createElement("div");r.className="ls-digit-wrap";let a=document.createElement("div");a.className="ls-digit-grid",a.setAttribute("role","img"),a.setAttribute("aria-label",`8 by 8 handwritten digit ${e.presetLabels[n]??n} encoded into slits S1 through S8`);for(let l=0;l<8;l++){let c=document.createElement("div");c.className="ls-digit-row",c.dataset.slitRow=String(l),c.title=`Row ${l+1} \u2192 Slit S${l+1} (click to toggle)`,c.addEventListener("click",()=>this.callbacks.onToggleSlit(l));let h=document.createElement("span");h.className="ls-digit-rowtag",h.textContent=`S${l+1}`,c.appendChild(h);let d=s[l]??"........";for(let f=0;f<8;f++){let p=d[f]==="#",g=e.phaseMask[l]?.[f]??1,v=document.createElement("span");v.className=p?g>=0?"ls-digit-px is-lit is-pos":"ls-digit-px is-lit is-neg":"ls-digit-px",c.appendChild(v)}a.appendChild(c),this.modalitySlitElements.push(c)}let o=document.createElement("div");o.className="ls-digit-legend",o.innerHTML=`
      <div class="ls-digit-readout">
        <span class="ls-digit-badge">DIGIT ${e.presetLabels[n]??n}</span>
        <span class="ls-digit-note">S<sub>r+1</sub> = \u03A3<sub>c</sub> px \xB7 K<sub>r,c</sub></span>
      </div>
      <div class="ls-digit-signs">
        <span><i class="ls-sign-pos"></i>+1 (0 rad)</span>
        <span><i class="ls-sign-neg"></i>&minus;1 (&pi; rad)</span>
      </div>
    `,r.appendChild(a),r.appendChild(o),this.modalityBodyEl.appendChild(r)}renderAudioModality(e,t,n){let s=Le(t,0,Math.max(0,e.presetWaveforms.length-1)),r=e.presetWaveforms[s]??[],a=Math.max(1,r.length),o=Math.max(.15,...r.map(v=>Math.abs(v))),l=256,c=66,h=30,d=22,f=hn("svg",{viewBox:`0 0 ${l} ${c}`,class:"ls-audio-svg",role:"img","aria-label":`64-sample audio waveform ${e.presetLabels[s]??""} split into 8 slit bands`}),p=l/8;for(let v=0;v<8;v++){let m=(n[v]??0)>=0?"is-pos":"is-neg",u=hn("rect",{x:(v*p+.8).toFixed(2),y:2,width:(p-1.6).toFixed(2),height:c-14,rx:2,class:`ls-audio-band ${m}`});u.addEventListener("click",()=>this.callbacks.onToggleSlit(v)),f.appendChild(u),this.modalityAudioBands.push(u);let b=hn("text",{x:((v+.5)*p).toFixed(1),y:c-2,"text-anchor":"middle",class:"ls-audio-band-lbl"});b.textContent=`S${v+1}`,f.appendChild(b)}f.appendChild(hn("line",{x1:0,y1:h,x2:l,y2:h,class:"ls-audio-zero"}));let g=[];for(let v=0;v<a;v++){let m=(v+.5)/a*l,u=h-r[v]/o*d;g.push(`${m.toFixed(1)},${u.toFixed(1)}`)}f.appendChild(hn("polyline",{points:g.join(" "),class:"ls-audio-wave"})),this.modalityBodyEl.appendChild(f)}renderLlmModality(e,t,n){let s=document.createElement("div");s.className="ls-llm-prompt";let r=document.createElement("span");r.className="ls-llm-prefix",r.textContent=e.promptPrefix;let a=document.createElement("span");a.className="ls-llm-blank",a.textContent=`[ ${n||e.promptBlank} ]`,this.modalityLlmBlankEl=a,s.appendChild(r),s.appendChild(a),this.modalityBodyEl.appendChild(s);let o=document.createElement("div");o.className="ls-llm-features";let l=Math.max(.15,...t.map(c=>Math.abs(c)));for(let c=0;c<8;c++){let h=t[c]??0,d=document.createElement("div");d.className=`ls-llm-feat ${h>=0?"is-pos":"is-neg"}`,d.title=`S${c+1}: ${e.featureNames[c]??`f${c}`} (${h>=0?"+":""}${h.toFixed(2)})`,d.addEventListener("click",()=>this.callbacks.onToggleSlit(c));let f=document.createElement("span");f.className="ls-llm-fname",f.textContent=`${c+1}\xB7${e.featureNames[c]??`f${c}`}`;let p=document.createElement("span");p.className="ls-llm-fbar-wrap";let g=document.createElement("span");g.className="ls-llm-fbar",g.style.width=`${Math.round(Le(Math.abs(h)/l,.08,1)*100)}%`,p.appendChild(g),d.appendChild(f),d.appendChild(p),o.appendChild(d),this.modalitySlitElements.push(d)}this.modalityBodyEl.appendChild(o)}updatePhasorPlot(e,t,n,s,r,a){let o=0,l=0;for(let f=0;f<8;f++){let p=n[f]??0,g=s[f]??0,v=Math.hypot(p,g),m=o+p,u=l+g,b=e.stepLines[f],_=e.stepDots[f];if(v>1e-5){let x=Le(o*a,-1.12,1.12),R=Le(-l*a,-1.12,1.12),C=Le(m*a,-1.12,1.12),w=Le(-u*a,-1.12,1.12);b.setAttribute("x1",x.toFixed(3)),b.setAttribute("y1",R.toFixed(3)),b.setAttribute("x2",C.toFixed(3)),b.setAttribute("y2",w.toFixed(3)),b.setAttribute("class",(r[f]??0)>=0?"ls-ph-step is-pos":"ls-ph-step is-neg"),b.style.display="",_.setAttribute("cx",C.toFixed(3)),_.setAttribute("cy",w.toFixed(3)),_.setAttribute("class",(r[f]??0)>=0?"ls-ph-dot is-pos":"ls-ph-dot is-neg"),_.style.display=""}else b.style.display="none",_.style.display="none";o=m,l=u}let c=Math.hypot(o,l),h=Le(o*a,-1.12,1.12),d=Le(-l*a,-1.12,1.12);e.resLine.setAttribute("x2",h.toFixed(3)),e.resLine.setAttribute("y2",d.toFixed(3)),e.resDot.setAttribute("cx",h.toFixed(3)),e.resDot.setAttribute("cy",d.toFixed(3)),e.labelEl.textContent=t,e.magEl.textContent=`|A|=${c.toFixed(2)}`}update(e){let{state:t,meta:n,composed:s,inputVector:r,rampValue:a,rampPlaying:o}=e,l=Le(t.scanZ,0,1),c=l*this.physics.slabLengthMm,h=wi(t.stageProgress),d=Le(s.winnerIndex,0,7),f=Le(s.cancelledIndex,0,7),p=n.outputLabels[d]??`y${d}`,g=n.outputLabels[f]??`y${f}`;this.els.badgeEl&&(this.els.badgeEl.textContent=oi[h].topologyBadge),this.els.zScanOverlayEl&&(this.els.zScanOverlayEl.textContent=`z-scan: ${c.toFixed(2)} / ${this.physics.slabLengthMm.toFixed(1)} mm`);let v=Le(Math.floor(l*8),0,7);this.matrixScanStageEl.textContent=`z=${c.toFixed(2)}mm \xB7 col ${v+1}`;let m=`${n.id}:${t.inputPresetIndex}`;m!==this.lastModalityKey?(this.lastModalityKey=m,this.renderModalityCard(n,t.inputPresetIndex,r,p)):this.modalityLlmBlankEl&&n.modality.kind==="llm"&&(this.modalityLlmBlankEl.textContent=`[ ${p} ]`);let u=Math.max(.15,...r.map(O=>Math.abs(O))),b=[],_=0;for(let O=0;O<8;O++){let F=Le(t.slitAlpha[O]??0,0,1),N=r[O]??0,z=F>.12;z&&_++,b.push(`${Math.round(F*20)}:${N>=0?"+":"-"}`);let U=this.slitButtons[O];U.classList.toggle("is-on",z),U.classList.toggle("is-pos",N>=0),U.classList.toggle("is-neg",N<0),U.setAttribute("aria-checked",z?"true":"false");let G=Math.round(Le(Math.abs(N)/u,.08,1)*100);this.slitFillBars[O].style.height=`${G}%`,this.slitPolarityEls[O].textContent=N>=0?"+":"\u2212",this.slitAlphaBars[O].style.transform=`scaleX(${F.toFixed(3)})`}let x=`${_}/8 ON`;this.activeSlitsBadgeEl.textContent=x;let R=`${m}|${b.join(",")}`;if(R!==this.lastSlitMaskKey){this.lastSlitMaskKey=R;for(let O=0;O<8;O++){let F=(t.slitAlpha[O]??0)>.12;this.modalitySlitElements[O]?.classList.toggle("is-slit-on",F),this.modalitySlitElements[O]?.classList.toggle("is-slit-off",!F),this.modalityAudioBands[O]?.classList.toggle("is-slit-on",F),this.modalityAudioBands[O]?.classList.toggle("is-slit-off",!F),this.matrixColHeaders[O]?.classList.toggle("is-slit-on",F),this.matrixColHeaders[O]?.classList.toggle("is-slit-off",!F);for(let N=0;N<8;N++)this.matrixCells[N][O]?.classList.toggle("is-slit-muted",!F)}}let C=Le(a,0,8).toFixed(2);document.activeElement!==this.rampSlider&&this.rampSlider.value!==C&&(this.rampSlider.value=C),this.rampReadoutEl.textContent=Math.abs(a-Math.round(a))<.05?`${Math.round(a)}/8`:`${a.toFixed(1)}/8`,o!==this.lastRampPlaying&&(this.lastRampPlaying=o,this.playRampBtn.classList.toggle("is-active",o),this.playRampBtn.setAttribute("aria-pressed",o?"true":"false"),this.playRampBtn.textContent=o?"Stop":"Play 1\u21928"),t.rampOrder!==this.lastRampOrder&&(this.lastRampOrder=t.rampOrder,this.rampOrderBtn.textContent=t.rampOrder==="center"?"Center":"L\u2192R");let w=Le(t.weightGamma,0,1),P=Math.round(w*100);if(P!==this.lastGammaOn){this.lastGammaOn=P;let O=w>=.5;this.gammaToggleBtn.classList.toggle("is-compiled",O),this.gammaToggleBtn.setAttribute("aria-checked",O?"true":"false"),w<.02?this.gammaToggleValEl.textContent="Blank (\u03B3=0)":w>.98?this.gammaToggleValEl.textContent="Compiled (\u03B3=1)":this.gammaToggleValEl.textContent=`Weights \u03B3=${w.toFixed(2)}`,this.matrixGridEl.classList.toggle("is-blank-slab",w<.08)}let S=`${n.id}`;if(S!==this.lastMatrixScenarioKey){this.lastMatrixScenarioKey=S;let O=n.modality.kind==="image"?"Handwriting Recognition \xB7 8\xD78 Mask":n.modality.kind==="audio"?"Audio Filterbank \xB7 8-pt DCT-II Mask":"Next-Token Projection \xB7 8\xD78 Mask";this.matrixLayerTagEl.textContent=O;let F=.01;for(let N=0;N<8;N++)for(let z=0;z<8;z++)F=Math.max(F,Math.abs(n.weightMatrix[N]?.[z]??0));for(let N=0;N<8;N++)for(let z=0;z<8;z++){let U=n.weightMatrix[N]?.[z]??0,G=Le(Math.abs(U)/F,0,1),D=this.matrixCells[N][z],A=(.14+G*.84).toFixed(2);D.style.backgroundColor=U>=0?`rgba(52, 211, 153, ${A})`:`rgba(251, 113, 133, ${A})`,D.title=`W[${n.outputLabels[N]??N}, S${z+1}] = ${U>=0?"+":""}${U.toFixed(3)}`}}if(v!==this.lastActiveScanCol){if(this.lastActiveScanCol>=0){this.matrixColHeaders[this.lastActiveScanCol]?.classList.remove("is-scan");for(let O=0;O<8;O++)this.matrixCells[O][this.lastActiveScanCol]?.classList.remove("is-scan")}this.matrixColHeaders[v]?.classList.add("is-scan");for(let O=0;O<8;O++)this.matrixCells[O][v]?.classList.add("is-scan");this.lastActiveScanCol=v}let y=t.incoherentCompare>.5,I=w>.15?1:0;if(s!==this.lastComposedRef||y!==this.lastRenderedIncohMode||I!==this.lastRenderedGammaBucket){this.lastComposedRef=s,this.lastRenderedIncohMode=y,this.lastRenderedGammaBucket=I;let O=s.phasorsRe[d]??new Float64Array(8),F=s.phasorsIm[d]??new Float64Array(8),N=s.phasorsRe[f]??new Float64Array(8),z=s.phasorsIm[f]??new Float64Array(8),U=.2;for(let le of[[O,F],[N,z]]){let he=0,we=0;for(let He=0;He<8;He++)he+=le[0][He]??0,we+=le[1][He]??0,U=Math.max(U,Math.hypot(he,we))}let G=1/(U*1.12);this.updatePhasorPlot(this.phasorWinner,`WIN \xB7 ${p}`,O,F,r,G),this.updatePhasorPlot(this.phasorCancelled,`CANCEL \xB7 ${g}`,N,z,r,G);let D=K0(s.winnerCoherentGain);this.phasorGainBadgeEl.textContent=`\u0393 ${D}`;let A=Math.max(n.refs.pRef,1e-6),re=Math.max(...n.targetPowers,1e-6),ue=Le((y?s.incoherentPowers[d]:s.coherentPowers[d])/A,0,1.25),de=w<.5;this.topPredictionBoxEl.classList.toggle("is-uncompiled",de||y),_===0?(this.topLabelEl.textContent="NO INPUT",this.topPredictionEl.textContent="\u2014",this.topPeakPctEl.textContent="0% pk"):de?(this.topLabelEl.textContent="BLANK SLAB (\u03B3=0)",this.topPredictionEl.textContent="No weights loaded",this.topPeakPctEl.textContent=`${Si(ue)} raw`):y?(this.topLabelEl.textContent="NO INTERFERENCE",this.topPredictionEl.textContent=`"${p}" (flat)`,this.topPeakPctEl.textContent=`${Si(ue)} inc`):(this.topLabelEl.textContent="PREDICTED",this.topPredictionEl.textContent=`"${p}"`,this.topPeakPctEl.textContent=`${Si(ue)} pk`);for(let le=0;le<8;le++){let he=Le((s.coherentPowers[le]??0)/A,0,1.15),we=Le((s.incoherentPowers[le]??0)/A,0,1.15),He=Le((s.digitalRefPowers[le]??0)/re,0,1),ye=y?we:he,Ge=_>0&&le===d;this.logitRows[le].classList.toggle("is-top",Ge),this.logitRows[le].classList.toggle("is-incoh-mode",y),this.logitLabels[le].textContent=n.outputLabels[le]??`y${le}`,this.logitCohFills[le].style.width=`${Le(ye*100,ye>1e-4?1.5:0,100).toFixed(1)}%`,this.logitIncOutlines[le].style.width=`${Le(we*100,we>1e-4?1.5:0,100).toFixed(1)}%`,this.logitRefTicks[le].style.left=`${Le(He*100,0,99).toFixed(1)}%`,this.logitRefTicks[le].style.opacity=w>.15?"0.92":"0.28",this.logitValues[le].textContent=Si(ye);let Oe=n.outputLabels[le]??`y${le}`;this.logitRows[le].title=Ge?de?`Sensor "${Oe}": highest raw light (${Si(ye)} of reference) on blank slab (\u03B3=0, no weights)`:`Sensor "${Oe}": MOST LIGHT hitting sensor (${Si(ye)} of reference) \u2192 Prediction`:ye<.04?`Sensor "${Oe}": LEAST LIGHT hitting sensor (${Si(ye)}) \u2014 waves cancel destructively here`:`Sensor "${Oe}": ${Si(ye)} of reference light hitting this photodiode`}let Te=Le(s.cosineVsDigital,0,1),Y=Le(s.relocatedFractionM*100,0,200),Z=`${s.activeSlitCount}/8`;this.cosSimBadgeEl.textContent=`cos ${Te.toFixed(3)}`,this.metricSlitsEl.textContent=Z,this.metricGainEl.textContent=D,this.metricRelocatedEl.textContent=`${Y.toFixed(1)}%`,this.metricCosineEl.textContent=Te.toFixed(3),this.els.slitsFooterEl&&(this.els.slitsFooterEl.textContent=Z),this.els.gainFooterEl&&(this.els.gainFooterEl.textContent=D),this.els.relocatedFooterEl&&(this.els.relocatedFooterEl.textContent=`${Y.toFixed(1)}%`),this.els.fidelityFooterEl&&(this.els.fidelityFooterEl.textContent=`${(Te*100).toFixed(1)}%`),this.els.latencyFooterEl&&(this.els.latencyFooterEl.textContent=`${n.metrics.opticalLatencyPs.toFixed(1)} ps`)}}destroy(){for(let e of this.cleanupFns)e();this.cleanupFns.length=0}};function Wn(i){return[Le(i?.[0]??0,0,1),Le(i?.[1]??0,0,1),Le(i?.[2]??0,0,1),Le(i?.[3]??0,0,1),Le(i?.[4]??0,0,1),Le(i?.[5]??0,0,1),Le(i?.[6]??0,0,1),Le(i?.[7]??0,0,1)]}function Rr(i,e){let t=i.modality.presetInputs;if(t.length===0)return i.inputVector;let n=Le(Math.round(e),0,t.length-1);return t[n]??i.inputVector}function bi(i){let e=0;for(let t=0;t<8;t++)e+=Le(i[t]??0,0,1);return e}function J0(i){let e=Le(i,0,1)*7,t=Math.floor(e),n=e-t,s=zt(.18,.88,n);return Le(1+t+s,1,8)}function Vu(i,e,t=!1){if(!t)try{return{engine:new Vo(i,e),kind:"webgl"}}catch(s){console.warn("[AsphericLightSurface] WebGL unavailable, falling back to Canvas2D:",s instanceof Error?s.message:String(s))}return{engine:new Wo(i,e),kind:"canvas2d"}}function Ec(){let i=li(0);return{stageProgress:0,scenarioIndex:0,inputPresetIndex:4,slitAlpha:Wn(i.slitAlpha),weightGamma:i.weightGamma,incoherentCompare:0,rampOrder:"lr",scanZ:.28,opticalPhase:.4,orbitYawOffset:0,orbitPitchOffset:0}}var $t=null;async function j0(i,e={}){let t=e.bakedBasePath,n=await Jo(t),s=Lr(n.physics),r=Ur(n.physics.nx,n.physics.nz),a=new Map;await Promise.all(n.scenarios.map(async(v,m)=>{let u=await jo(n,m,t);a.set(m,u)}));let{engine:o,kind:l}=Vu(i,n.physics,e.preferCanvas2D);e.ambientCleanMode&&o.setAmbientCleanMode?.(!0);let c=n.scenarios[0];if(!c)throw new Error("Light Surface manifest contains no scenarios");let h={...Ec(),inputPresetIndex:c.modality.defaultPresetIndex},d=null,f="",p=v=>{let m=n.scenarios.length;if(m===0)return;let u=(h.scenarioIndex%m+m)%m,b=n.scenarios[u],_=a.get(u);if(!_)return;let x=Rr(b,h.inputPresetIndex),R=[u,h.inputPresetIndex,Math.round(h.weightGamma*1e3),...h.slitAlpha.map(C=>Math.round(C*1e3))].join("|");(R!==f||!d)&&(f=R,d=Qo(_,s,n.physics,b,x,h.slitAlpha,h.weightGamma,r),o.updateComposed(d,b,x,n.physics)),o.resize(),o.render(h,v)};p();let g={setStage(v){h.stageProgress=Le(v,0,wn);let m=li(h.stageProgress);h.slitAlpha=Wn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setStageProgress(v){h.stageProgress=Le(v,0,wn);let m=li(h.stageProgress);h.slitAlpha=Wn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setScenario(v){let m=n.scenarios.length;h.scenarioIndex=(v%m+m)%m,h.inputPresetIndex=n.scenarios[h.scenarioIndex]?.modality.defaultPresetIndex??0,p()},setInputPreset(v){let m=n.scenarios[h.scenarioIndex],u=Math.max(0,(m?.modality.presetInputs.length??1)-1);h.inputPresetIndex=Le(Math.round(v),0,u),p()},setSlitAlpha(v){h.slitAlpha=Wn(v),p()},setWeightGamma(v){h.weightGamma=Le(v,0,1),p()},setIncoherentCompare(v){h.incoherentCompare=Le(v,0,1),p()},setAutoTour(){},renderDeterministic(v,m){let u=n.scenarios.length;h.stageProgress=Le(v.stageProgress,0,wn),h.scenarioIndex=(v.scenarioIndex%u+u)%u;let b=n.scenarios[h.scenarioIndex],_=Math.max(0,(b?.modality.presetInputs.length??1)-1);h.inputPresetIndex=Le(Math.round(v.inputPresetIndex),0,_),h.slitAlpha=Wn(v.slitAlpha),h.weightGamma=Le(v.weightGamma,0,1),h.incoherentCompare=Le(v.incoherentCompare,0,1),h.rampOrder=v.rampOrder==="center"?"center":"lr",h.scanZ=Le(v.scanZ,0,1),h.opticalPhase=v.opticalPhase,h.orbitYawOffset=v.orbitYawOffset??0,h.orbitPitchOffset=v.orbitPitchOffset??0,p(m)},getState(){return{...h,slitAlpha:Wn(h.slitAlpha),activeStage:wi(h.stageProgress),renderer:l}},destroy(){o.destroy()}};return $t=g,g}async function Gu(i="#light-surface-root",e={}){let t=typeof i=="string"?document.querySelector(i):i;if(!t)throw new Error(`Light Surface mount root not found: ${String(i)}`);let n=t.querySelector('[data-ls="canvas"]'),s=t.querySelector('[data-ls="hud-rail"]');if(!n||!s)throw new Error('Light Surface markup missing [data-ls="canvas"] or [data-ls="hud-rail"]');let r=e.bakedBasePath,a=await Jo(r),o=Lr(a.physics),l=Ur(a.physics.nx,a.physics.nz),c=new Map,h=new Map,d=V=>{let $=c.get(V);if($)return Promise.resolve($);let J=h.get(V);if(J)return J;let Ie=jo(a,V,r).then(me=>(c.set(V,me),me));return h.set(V,Ie),Ie};await d(0);for(let V=1;V<a.scenarios.length;V++)d(V);let{engine:f,kind:p}=Vu(n,a.physics,e.preferCanvas2D);e.ambientCleanMode&&f.setAmbientCleanMode?.(!0);let g=t.querySelector('[data-ls="topology-badge"]'),v=t.querySelector('[data-ls="z-scan-overlay"]'),m=t.querySelector('[data-ls="footer-pde"]'),u=t.querySelector('[data-ls="footer-slits"]'),b=t.querySelector('[data-ls="footer-gain"]'),_=t.querySelector('[data-ls="footer-relocated"]'),x=t.querySelector('[data-ls="footer-fidelity"]'),R=t.querySelector('[data-ls="footer-latency"]'),C=t.querySelector('[data-ls="scenario-bar"]'),w=t.querySelector('[data-ls="stage-steps"], [data-ls="chapter-steps"]'),P=t.querySelector('[data-ls="auto-tour"]'),S=t.querySelector('[data-ls="video-mode"]'),y=t.querySelector('[data-ls="video-panel"]'),I=t.querySelector('[data-ls="video-back"]'),O=t.querySelector('[data-ls="showcase-video"]'),F=t.querySelector('[data-ls="stage-body"]'),N=!1,z=Array.from(t.querySelectorAll("[data-ls-stage], [data-ls-chapter]")),U=t.querySelector('[data-ls="mobile-narrative"]'),G=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,D=a.scenarios[0];if(!D)throw new Error("Light Surface manifest contains no scenarios");let A={...Ec(),inputPresetIndex:D.modality.defaultPresetIndex},re=0,ue=0,de=0,Te=!!e.autoTour,Y=0,Z=!1,le=!0,he=!1,we=0,He=0,ye=0,Ge=0,Oe=!1,We=0,L=!0,it=!1,ne=!1,ce=0,Q=bi(A.slitAlpha),ve=6,se=Wn(A.slitAlpha),T=Array.from({length:8},(V,$)=>({active:!1,from:A.slitAlpha[$],to:A.slitAlpha[$],elapsed:0,duration:.28})),M=A.weightGamma,B={active:!1,from:A.weightGamma,to:A.weightGamma,elapsed:0,duration:.32},ee=0,ae=Rr(D,A.inputPresetIndex),te=Array.from(ae),Ue=Array.from(ae),xe=Array.from(ae),Ce=1,Ze=.2,pe="idle",Me=1,ze=0,ke=null,Fe=.22,nt=.28,Ke=null,ht="",k=()=>window.innerWidth>=1024;function Se(){Oe=!0,We=re,Te&&xn(!1)}function ie(V,$,J=.28){let Ie=Le($,0,1);if(se[V]=Ie,G||Z){A.slitAlpha[V]=Ie,T[V].active=!1;return}T[V]={active:!0,from:A.slitAlpha[V],to:Ie,elapsed:0,duration:J}}function W(V,$=.32){let J=Le(V,0,1);if(M=J,G||Z){A.weightGamma=J,B.active=!1;return}B.active=!0,B.from=A.weightGamma,B.to=J,B.elapsed=0,B.duration=$}function oe(V){for(let $=0;$<8;$++)A.slitAlpha[$]=V[$],se[$]=V[$],T[$].active=!1;Q=bi(A.slitAlpha)}function fe(V,$=!1){let J=a.scenarios[A.scenarioIndex];if(!J)return;let Ie=Math.max(0,J.modality.presetInputs.length-1),me=Le(Math.round(V),0,Ie);A.inputPresetIndex=me;let Ne=Rr(J,me);if($||G||Z){te=Array.from(Ne),Ue=Array.from(Ne),xe=Array.from(Ne),Ce=Ze,Ae();return}Ue=Array.from(te),xe=Array.from(Ne),Ce=0}function be(V){let $=a.scenarios.length;if($===0)return;let J=(V%$+$)%$;if(d(J),vn(J),!(J===A.scenarioIndex&&pe==="idle")){if(G||Z){ke=null,pe="idle",Me=1,d(J).then(()=>{A.scenarioIndex=J;let Ie=a.scenarios[J];fe(Ie?.modality.defaultPresetIndex??0,!0),Ae()});return}ke=J,pe!=="fading-out"&&(pe="fading-out",ze=(1-Me)*Fe)}}function Ye(V){V&&Se(),ne=!0,ce=0,Q=1,W(1,.35),oe(Ji(1,A.rampOrder)),G&&(ne=!1,Q=8,oe(Ji(8,A.rampOrder)),A.weightGamma=1,Ae())}function Xe(){ne=!1}let _e=new Xo({railContainer:s,badgeEl:g,zScanOverlayEl:v,pdeFooterEl:m,slitsFooterEl:u,gainFooterEl:b,relocatedFooterEl:_,fidelityFooterEl:x,latencyFooterEl:R},a.physics,{onSelectInputPreset(V){Z=!1,!it&&M<.5&&(Se(),A.weightGamma=1,M=1,B.active=!1,bi(se)<1.5&&oe([1,1,1,1,1,1,1,1])),fe(V,!0)},onToggleSlit(V){Z=!1,Xe(),Se();let $=se[V]>.5?0:1;ie(V,$,.28),Q=bi(se),G&&Ae()},onSoloSlit(V){Z=!1,Xe(),Se();for(let $=0;$<8;$++)ie($,$===V?1:0,.28);Q=1,G&&Ae()},onRampChange(V){Z=!1,Xe(),Se(),Q=Le(V,0,8),oe(Ji(Q,A.rampOrder)),Ae()},onTogglePlayRamp(){Z=!1,ne?Xe():Ye(!0)},onToggleRampOrder(){Z=!1,A.rampOrder=A.rampOrder==="lr"?"center":"lr",(Oe||ne)&&oe(Ji(Q,A.rampOrder)),Ae()},onToggleWeightGamma(){Z=!1,Se();let V=M>=.5?0:1;it=V<.5,W(V,.32),G&&Ae()},onIncoherentHoldChange(V){Z=!1,ee=V?1:0,G&&(A.incoherentCompare=ee,Ae())}}),Ve=[];C&&(C.setAttribute("role","radiogroup"),C.innerHTML="",a.scenarios.forEach((V,$)=>{let J=document.createElement("button");J.type="button",J.className=`ls-pill-btn${$===0?" is-active":""}`,J.setAttribute("role","radio"),J.setAttribute("aria-checked",$===0?"true":"false"),J.dataset.scenario=String($),J.textContent=V.shortName,C.appendChild(J),Ve.push(J)}));let st=[];w&&(w.innerHTML="",oi.forEach((V,$)=>{let J=document.createElement("button");J.type="button",J.className=`ls-step-btn${$===0?" is-active":""}`,J.setAttribute("role","tab"),J.setAttribute("aria-selected",$===0?"true":"false"),J.setAttribute("title",`${V.code} \xB7 ${V.title}`),J.dataset.stage=String($),J.textContent=V.code,w.appendChild(J),st.push(J)}));function yt(V){if(!U)return;let $=oi[V];U.innerHTML=`
      <div class="ls-card-tag">${$.tag}</div>
      <h3 class="ls-card-title">${$.title}</h3>
      <p class="ls-card-lead">${$.lead}</p>
      <p class="ls-card-body">${$.body}</p>
      <div class="ls-card-formula">
        <span>${$.formulaLabel}</span>
        <code>${$.formulaValue}</code>
      </div>
    `}let _t=-1;function St(V){if(!k())return;let $=z.find(Ne=>Number(Ne.dataset.lsStage??Ne.dataset.lsChapter)===V);if(!$)return;Ge=performance.now()+1200;let J=$.getBoundingClientRect(),Ie=Math.max(92,(window.innerHeight-J.height)*.42),me=window.scrollY+J.top-Ie;window.scrollTo({top:Math.max(0,me),behavior:"smooth"})}function Yt(V,$=!1){let J=wi(V);!$&&J===ye||(ye=J,z.forEach(Ie=>{let me=Ie.dataset.lsStage??Ie.dataset.lsChapter,Ne=Number(me);Ie.classList.toggle("is-active",Ne===J)}),st.forEach((Ie,me)=>{let Ne=me===J;Ie.classList.toggle("is-active",Ne),Ie.setAttribute("aria-selected",Ne?"true":"false")}),yt(J))}function vn(V){Ve.forEach(($,J)=>{let Ie=J===V;$.classList.toggle("is-active",Ie),$.setAttribute("aria-checked",Ie?"true":"false")})}function xn(V){if(Te=V,t?.classList.toggle("is-auto-tour",V),P&&(P.classList.toggle("is-active",V),P.setAttribute("aria-pressed",V?"true":"false"),P.textContent=V?"Tour: On":"Auto-Tour"),V){Oe=!1,it=!1,Xe();let $=wi(A.stageProgress);Y=$*6.6,_t=$,St($)}else _t=-1}function Tn(V,$=!1,J=!1){let Ie=Le(V,0,wn);if(xn(!1),Oe=!1,Xe(),re=Ie,Ie<5&&(L=!0),$||G){A.stageProgress=Ie;let me=li(Ie);oe(me.slitAlpha),A.weightGamma=me.weightGamma,M=me.weightGamma,B.active=!1}J&&k()&&St(Ie),Yt(Ie),($||G)&&Ae()}Ve.forEach((V,$)=>{V.addEventListener("click",()=>{Z=!1,be($)})}),st.forEach((V,$)=>{V.addEventListener("click",()=>{Z=!1,Tn($,!1,!0)})}),z.forEach(V=>{let $=()=>{Z=!1;let J=Number(V.dataset.lsStage??V.dataset.lsChapter);Tn(J,!1,!0)};V.addEventListener("click",$),V.addEventListener("keydown",J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),$())})}),P&&P.addEventListener("click",()=>{Z=!1,N&&ri(!1),xn(!Te)});function ri(V){N=V,y&&(y.hidden=!V),F&&(F.hidden=V),S&&(S.classList.toggle("is-active",V),S.setAttribute("aria-pressed",V?"true":"false"),S.textContent=V?"Live 3D":"1080p Video"),V?(xn(!1),O&&O.play().catch(()=>{})):(O&&O.pause(),f.resize(),Ae())}S&&S.addEventListener("click",()=>{Z=!1,ri(!N)}),I&&I.addEventListener("click",()=>ri(!1));let Xn=V=>{if(!le||Z||V.metaKey||V.ctrlKey||V.altKey)return;let $=V.target;if($&&($.tagName==="INPUT"||$.tagName==="TEXTAREA"||$.tagName==="SELECT"||$.isContentEditable))return;let J=-1;if(V.code.startsWith("Digit")&&V.code.length===6){let Ie=Number(V.code.charAt(5));Ie>=1&&Ie<=8&&(J=Ie-1)}else V.key>="1"&&V.key<="8"&&(J=Number(V.key)-1);if(J>=0&&J<8){if(V.preventDefault(),Xe(),Se(),V.shiftKey){for(let Ie=0;Ie<8;Ie++)ie(Ie,Ie===J?1:0,.28);Q=1}else{let Ie=se[J]>.5?0:1;ie(J,Ie,.28),Q=bi(se)}G&&Ae()}};window.addEventListener("keydown",Xn);let ai=n.parentElement,tn=t.querySelector('[data-ls="hover-tooltip"]'),qn=!1,Ei=0,Zi=0,Ki=0,bt=0,Dn=()=>{tn&&(tn.hidden=!0),f.setHoveredTarget?.(null,-1),n.style.cursor=qn?"grabbing":"grab"},E=V=>{if(!(V.button!==0&&V.pointerType==="mouse")){qn=!0,Ei=V.clientX,Zi=V.clientY,Ki=ue,bt=de,Dn(),n.classList.add("is-dragging");try{n.setPointerCapture(V.pointerId)}catch{}}},X=V=>{if(qn){let ut=V.clientX-Ei,Pt=V.clientY-Zi;ue=Le(Ki-ut*.0042,-.58,.58),de=Le(bt+Pt*.0028,-.26,.34),G&&(A.orbitYawOffset=ue,A.orbitPitchOffset=de,Ae());return}if(V.pointerType!=="mouse"||!tn||!ai)return;let $=f.pickHoverTarget?.(V.clientX,V.clientY)??null;if(!$){Dn();return}f.setHoveredTarget?.($.kind,$.index),n.style.cursor="pointer",tn.className=`ls-hover-tooltip is-${$.tone}`,tn.innerHTML=`
      <span class="ls-tt-badge">${$.badge}</span>
      <span class="ls-tt-title">${$.title}</span>
      <span class="ls-tt-metric">${$.metric}</span>
      <span class="ls-tt-desc">${$.description}</span>
    `,tn.hidden=!1;let J=ai.getBoundingClientRect(),Ie=tn.offsetWidth||236,me=tn.offsetHeight||86,Ne=V.clientX-J.left+14,Qe=V.clientY-J.top-me-12;Ne+Ie>J.width-10&&(Ne=Math.max(10,V.clientX-J.left-Ie-14)),Qe<42&&(Qe=Math.min(J.height-me-10,V.clientY-J.top+16)),tn.style.transform=`translate(${Math.round(Ne)}px, ${Math.round(Qe)}px)`},K=V=>{if(qn){qn=!1,n.classList.remove("is-dragging"),n.style.cursor="grab";try{n.releasePointerCapture(V.pointerId)}catch{}}},j=()=>{ue=0,de=0,G&&(A.orbitYawOffset=0,A.orbitPitchOffset=0,Ae())};n.addEventListener("pointerdown",E),n.addEventListener("pointermove",X),n.addEventListener("pointerup",K),n.addEventListener("pointercancel",K),n.addEventListener("pointerleave",Dn),n.addEventListener("dblclick",j);let q=!1,ge=()=>{if(q=!1,Z||Te||!k()||z.length<2||performance.now()<Ge)return;let V=window.innerHeight*.42,$=z.map(Ie=>{let me=Ie.getBoundingClientRect();return me.top+me.height*.42}),J=0;if(V<=$[0])J=0;else{let Ie=$.length-1;if(V>=$[Ie])J=Math.min(wn,Ie);else for(let me=0;me<Ie;me++)if(V>=$[me]&&V<=$[me+1]){let Ne=Math.max(1,$[me+1]-$[me]);J=me+Le((V-$[me])/Ne,0,1);break}}re=Le(J,0,wn),Oe&&Math.abs(re-We)>.5&&(Oe=!1,Xe()),re<4.2&&(L=!0)},Re=()=>{q||(q=!0,window.requestAnimationFrame(ge))},De=V=>{if(!Te)return;let $=V.target;$&&s.contains($)||xn(!1)};window.addEventListener("scroll",Re,{passive:!0}),window.addEventListener("wheel",De,{passive:!0}),window.addEventListener("touchmove",De,{passive:!0});let Be=n.parentElement??t,qe=new ResizeObserver(()=>{f.resize(),Ae()});qe.observe(Be);let $e=new IntersectionObserver(V=>{le=V[0]?.isIntersecting??!0},{threshold:.02});$e.observe(t);function Ae(){let V=a.scenarios.length;if(V===0)return;let $=(A.scenarioIndex%V+V)%V,J=a.scenarios[$],Ie=c.get($);if(!Ie)return;let me=[A.slitAlpha[0]*Me,A.slitAlpha[1]*Me,A.slitAlpha[2]*Me,A.slitAlpha[3]*Me,A.slitAlpha[4]*Me,A.slitAlpha[5]*Me,A.slitAlpha[6]*Me,A.slitAlpha[7]*Me],Ne=[$,Math.round(A.weightGamma*1e3),...me.map(Pt=>Math.round(Pt*1e3)),...te.map(Pt=>Math.round(Pt*1e3))].join("|"),Qe;Ne!==ht||!Ke?(ht=Ne,Qe=Qo(Ie,o,a.physics,J,te,me,A.weightGamma,l),Ke=Qe,f.updateComposed(Qe,J,te,a.physics)):Qe=Ke;let ut=Me<.999?{...A,slitAlpha:me}:A;f.render(ut),_e.update({state:ut,meta:J,composed:Qe,inputVector:te,rampValue:Q,rampPlaying:ne}),Yt(A.stageProgress)}yt(0),f.resize(),ge(),A.stageProgress=re;let je=li(A.stageProgress);oe(je.slitAlpha),A.weightGamma=je.weightGamma,M=je.weightGamma,Ae(),t.setAttribute("data-ls-ready",p);let ot=V=>{if(he)return;if(we=window.requestAnimationFrame(ot),Z||!le||N){He=V;return}let $=He>0?Math.min(.05,(V-He)*.001):.016;if(He=V,G)return;if(A.scanZ=(A.scanZ+$*.145)%1,A.opticalPhase+=$*2.15,Te){Y+=$;let me=6.6,Ne=me*6,Qe=Math.floor((Y-$)/Ne);if(Math.floor(Y/Ne)>Qe&&a.scenarios.length>1){let Ot=((ke??A.scenarioIndex)+1)%a.scenarios.length;be(Ot),L=!0}let Pt=Y%Ne,ft=Math.floor(Pt/me),nn=Pt%me/me,Zt=zt(.76,1,nn);ft<5?re=ft+Zt:re=5*(1-Zt),ft!==_t&&(_t=ft,St(ft))}if(pe==="fading-out"){ze+=$;let me=Le(ze/Fe,0,1);if(Me=1-zt(0,1,me),me>=1&&ke!==null&&c.has(ke)){A.scenarioIndex=ke,ke=null;let Ne=a.scenarios[A.scenarioIndex];A.inputPresetIndex=Ne?.modality.defaultPresetIndex??0;let Qe=Rr(Ne,A.inputPresetIndex);te=Array.from(Qe),Ue=Array.from(Qe),xe=Array.from(Qe),Ce=Ze,pe="fading-in",ze=0,Me=0}}else if(pe==="fading-in"){ze+=$;let me=Le(ze/nt,0,1);Me=zt(0,1,me),me>=1&&(Me=1,pe="idle")}if(Ce<Ze){Ce=Math.min(Ze,Ce+$);let me=zt(0,1,Ce/Ze);for(let Ne=0;Ne<8;Ne++)te[Ne]=(Ue[Ne]??0)+((xe[Ne]??0)-(Ue[Ne]??0))*me}let J=1-Math.exp(-$*8.5);A.stageProgress+=(re-A.stageProgress)*J,A.orbitYawOffset=(A.orbitYawOffset??0)+(ue-(A.orbitYawOffset??0))*J,A.orbitPitchOffset=(A.orbitPitchOffset??0)+(de-(A.orbitPitchOffset??0))*J;let Ie=ee>A.incoherentCompare?22:16;if(A.incoherentCompare+=(ee-A.incoherentCompare)*(1-Math.exp(-$*Ie)),Math.abs(ee-A.incoherentCompare)<.002&&(A.incoherentCompare=ee),!Oe&&!ne&&L&&A.stageProgress>=4.72&&(L=!1,A.rampOrder="lr",Ye(!1)),ne){ce+=$;let Ne=Le(ce/(Te?4.2:ve),0,1);Q=J0(Ne);let Qe=Ji(Q,A.rampOrder);for(let ut=0;ut<8;ut++)A.slitAlpha[ut]=Qe[ut],se[ut]=Qe[ut],T[ut].active=!1;if(B.active){B.elapsed=Math.min(B.duration,B.elapsed+$);let ut=zt(0,1,B.elapsed/B.duration);A.weightGamma=B.from+(B.to-B.from)*ut,B.elapsed>=B.duration&&(B.active=!1)}Ne>=1&&(ne=!1,Q=8,oe([1,1,1,1,1,1,1,1]))}else if(Oe){for(let me=0;me<8;me++){let Ne=T[me];if(Ne.active){Ne.elapsed=Math.min(Ne.duration,Ne.elapsed+$);let Qe=zt(0,1,Ne.elapsed/Ne.duration);A.slitAlpha[me]=Ne.from+(Ne.to-Ne.from)*Qe,Ne.elapsed>=Ne.duration&&(A.slitAlpha[me]=Ne.to,Ne.active=!1)}}if(B.active){B.elapsed=Math.min(B.duration,B.elapsed+$);let me=zt(0,1,B.elapsed/B.duration);A.weightGamma=B.from+(B.to-B.from)*me,B.elapsed>=B.duration&&(A.weightGamma=B.to,B.active=!1)}Q=bi(A.slitAlpha)}else{let me=li(A.stageProgress),Ne=1-Math.exp(-$*11);for(let Qe=0;Qe<8;Qe++)A.slitAlpha[Qe]+=(me.slitAlpha[Qe]-A.slitAlpha[Qe])*Ne,se[Qe]=me.slitAlpha[Qe],T[Qe].active=!1;A.weightGamma+=(me.weightGamma-A.weightGamma)*Ne,M=me.weightGamma,B.active=!1,Q=bi(A.slitAlpha)}Ae()};G||(we=window.requestAnimationFrame(ot));let pt={setStage(V,$=!1){Z=!1,Tn(V,$,!1)},setStageProgress(V){Z=!1,xn(!1),Oe=!1,Xe(),re=Le(V,0,wn),A.stageProgress=re;let $=li(A.stageProgress);oe($.slitAlpha),A.weightGamma=$.weightGamma,M=$.weightGamma,Ae()},setScenario(V){Z=!1,be(V)},setInputPreset(V){Z=!1,fe(V)},setSlitAlpha(V){Z=!1,Xe(),Se();let $=Wn(V);for(let J=0;J<8;J++)ie(J,$[J],.28);Q=bi($),G&&Ae()},setWeightGamma(V){Z=!1,Se(),W(V,.32),G&&Ae()},setIncoherentCompare(V){Z=!1,ee=Le(V,0,1),G&&(A.incoherentCompare=ee,Ae())},setAutoTour(V){Z=!1,xn(V)},renderDeterministic(V){Z=!0,Te=!1,ne=!1,Oe=!0,pe="idle",Me=1,ke=null;let $=a.scenarios.length;A.stageProgress=Le(V.stageProgress,0,wn),re=A.stageProgress,A.scenarioIndex=(V.scenarioIndex%$+$)%$;let J=a.scenarios[A.scenarioIndex],Ie=Math.max(0,(J?.modality.presetInputs.length??1)-1);A.inputPresetIndex=Le(Math.round(V.inputPresetIndex),0,Ie);let me=Rr(J,A.inputPresetIndex);te=Array.from(me),Ue=Array.from(me),xe=Array.from(me),Ce=Ze,oe(Wn(V.slitAlpha)),A.weightGamma=Le(V.weightGamma,0,1),M=A.weightGamma,B.active=!1,A.incoherentCompare=Le(V.incoherentCompare,0,1),ee=A.incoherentCompare,A.rampOrder=V.rampOrder==="center"?"center":"lr",A.scanZ=Le(V.scanZ,0,1),A.opticalPhase=V.opticalPhase,A.orbitYawOffset=V.orbitYawOffset??0,A.orbitPitchOffset=V.orbitPitchOffset??0,ue=A.orbitYawOffset,de=A.orbitPitchOffset,vn(A.scenarioIndex),Yt(A.stageProgress,!0),f.resize(),c.has(A.scenarioIndex)?Ae():d(A.scenarioIndex).then(()=>Ae())},getState(){return{...A,slitAlpha:Wn(A.slitAlpha),activeStage:wi(A.stageProgress),renderer:p}},destroy(){he=!0,we&&window.cancelAnimationFrame(we),window.removeEventListener("scroll",Re),window.removeEventListener("wheel",De),window.removeEventListener("touchmove",De),window.removeEventListener("keydown",Xn),n.removeEventListener("pointerdown",E),n.removeEventListener("pointermove",X),n.removeEventListener("pointerup",K),n.removeEventListener("pointercancel",K),n.removeEventListener("pointerleave",Dn),n.removeEventListener("dblclick",j),qe.disconnect(),$e.disconnect(),_e.destroy(),f.destroy(),$t===pt&&($t=null)}};return $t=pt,window.__ASPHERIC_CONTROLLER__=pt,pt}function Q0(i,e){$t?.setStage(i,e)}function ev(i){$t?.setStageProgress(i)}function tv(i){$t?.setScenario(i)}function nv(i){$t?.setInputPreset(i)}function iv(i){$t?.setSlitAlpha(i)}function sv(i){$t?.setWeightGamma(i)}function rv(i){$t?.setIncoherentCompare(i)}function av(i){$t?.setAutoTour(i)}function ov(i){$t?.renderDeterministic(i)}function lv(){return $t?$t.getState():{...Ec(),activeStage:0,renderer:"webgl"}}function cv(){$t?.destroy()}if(typeof document<"u"){let i=()=>{if(window.__ASPHERIC_MANUAL_MOUNT__)return;let e=document.getElementById("light-surface-root");e&&Gu(e)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}return Zu(hv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
