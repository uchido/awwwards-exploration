import{t as e}from"./gsap.CvDoa17S.js";import{C as t,D as n,E as r,F as i,I as a,N as o,b as s,c,g as l,h as ee,k as te,m as u,t as d,v as f}from"./three.module.acfJgD1u.js";var p={shape:`circle`,aspect:1,radius:.16,imageZoom:1,panelH:.46,maxPanelW:.26,gap:.5,centerBoost:.3,boostFalloff:.6,turn:64,turnFalloff:1,focal:2.6,ease:.08,wheel:1,drag:1.4,touchDrag:1,touchEase:.22,friction:.9,clickSlop:6,touchClickSlop:12,flickIdleMs:90,drift:26,shrinkMax:40,shrinkAttack:.25,shrinkDecay:.06,clearColor:16777215,placeholder:15724523},ne={fitWidth:!0,fitScale:1.02,sizeX:.565,sizeY:1.4,posX:.5,posY:.5,rotation:0,spin:0,shape:`circle`,squareRound:0,zoom:0,dispersion:16,blur:0,glow:4.2,whiteGlow:0,novaSize:12,centerShade:1,blueRing:5,ringOnContent:!0,ringRadius:.49,ringWidth:.016,shimmer:!0,shimmerFreq:12,shimmerSpeed:3.5,shimmerDepth:.12,rimStart:.62,rimTangential:.18,rimInward:.12,rimFreq1:2,rimFreq2:1,blueColor:`#009dff`,rimLine:0,rimLinePos:.488,rimLineWidth:.003,vignette:0,vignetteSize:.3,samples:8},re={enabled:!0,delay:.1,startScale:.2,riseDuration:.7,stagger:.045,riseEase:`power3.out`,fromBelow:.9,growDelay:.05,growDuration:.8,growEase:`expo.out`,growStagger:.045,lensBloom:.8,lensBloomEase:`power2.inOut`},ie=`
	uniform vec2 uSize;
	uniform float uTurn;
	uniform float uFocal;
	varying vec2 vUv;
	void main() {
		vUv = uv;
		vec2 p = position.xy * uSize;
		float z = p.x * sin(uTurn);
		float k = uFocal / (uFocal - z);
		vec3 q = vec3(p.x * cos(uTurn) * k / uSize.x, p.y * k / uSize.y, 0.0);
		gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
	}
`,ae=`
	precision highp float;
	varying vec2 vUv;
	uniform sampler2D uMap;
	uniform float uHasMap;
	uniform vec2 uSize;
	uniform float uRadius;
	uniform vec2 uCover;
	uniform float uZoom;
	uniform vec3 uPlaceholder;
	uniform vec3 uBack;

	float sdRoundBox(vec2 p, vec2 b, float r) {
		vec2 q = abs(p) - b + r;
		return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
	}

	void main() {
		vec2 p = (vUv - 0.5) * uSize;
		float d = sdRoundBox(p, uSize * 0.5, uRadius);
		float a = clamp(0.5 - d, 0.0, 1.0);
		if (a <= 0.0) discard;
		vec2 uv = (vUv - 0.5) * uCover / uZoom + 0.5;
		vec4 t = texture2D(uMap, uv);
		// transparent pixels (app-icon corners) sit on the card colour
		vec3 c = uHasMap > 0.5 ? mix(uBack, t.rgb, t.a) : uPlaceholder;
		gl_FragColor = vec4(c, a);
	}
`,oe=`
	varying vec2 vUv;
	void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,se=`
	#define PI 3.14159265
	precision highp float;
	varying vec2 vUv;
	uniform sampler2D uTex;
	uniform vec2  uRes;
	uniform vec2  uCenter;
	uniform float uSizeX;
	uniform float uSizeY;
	uniform float uAspect;
	uniform float uZoom;
	uniform float uDispersion;
	uniform float uBlur;
	uniform float uGlow;
	uniform float uWhiteGlow;
	uniform float uNovaSize;
	uniform float uCenterShade;
	uniform float uBlueRing;
	uniform float uRingRadius;
	uniform float uRingWidth;
	uniform float uShimmer;
	uniform float uShimmerFreq;
	uniform float uShimmerSpeed;
	uniform float uShimmerDepth;
	uniform float uTime;
	uniform float uRimStart;
	uniform float uRimTangential;
	uniform float uRimInward;
	uniform float uRimFreq1;
	uniform float uRimFreq2;
	uniform vec3  uBlueColor;
	uniform vec3  uInkRef;
	uniform float uRingOnContent;
	uniform float uRimLine;
	uniform float uRimLinePos;
	uniform float uRimLineWidth;
	uniform float uVignette;
	uniform float uVignetteSize;
	uniform float uShape;
	uniform float uSquareRound;
	uniform float uRotation;
	uniform int   uSamples;

	const int MAX_SAMPLES = 16;

	float sdRoundBox(vec2 p, vec2 b, float r) {
		vec2 q = abs(p) - b + r;
		return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
	}

	vec3 discLens(vec2 center, float aspectCorrect, out float outA) {
		vec2 p = (vUv - center);
		p.x *= aspectCorrect;
		float ca = cos(uRotation), sa = sin(uRotation);
		p = mat2(ca, -sa, sa, ca) * p;
		vec2 halfSize = vec2(uSizeX, uSizeY);
		float dist = length(p / halfSize);
		outA = 0.0;

		float maskND;
		if (uShape > 0.5) {
			float corner = min(uSizeX, uSizeY) * clamp(uSquareRound, 0.0, 1.0);
			float sd = sdRoundBox(p, halfSize, corner);
			maskND = 1.0 + sd / min(uSizeX, uSizeY);
		} else {
			maskND = dist;
		}
		if (maskND > 1.0) return vec3(0.0);

		float shapeND = clamp(maskND, 0.0, 1.0);
		float nd = clamp(dist, 0.0, 1.0);
		vec2  offset = vUv - center;
		vec2  radialDir = normalize(offset + 1e-6);
		vec2  tangentDir = vec2(-radialDir.y, radialDir.x);
		float angle = atan(p.y, p.x);

		// inward pull + fluid rim waves
		float pull = uZoom * 0.30 * (nd * nd);
		float rimStrength = smoothstep(uRimStart, 1.0, nd);
		float fluidWave = sin(angle * uRimFreq1) * 0.55 + sin(angle * uRimFreq2) * 0.25;
		float rScreen = (uSizeX + uSizeY) * 0.5;
		vec2  rimOff = tangentDir * fluidWave * rimStrength * rScreen * uRimTangential;
		vec2  rimPull = -radialDir * rimStrength * rScreen * uRimInward;
		vec2 baseUV = center + offset * (1.0 - pull) + rimOff + rimPull;

		// chromatic dispersion (weighted multi-sample, per-channel normalised)
		float rimMask = smoothstep(0.55, 1.0, nd);
		vec2  dispDir = offset * uDispersion * 0.004 * rimMask;
		int N = uSamples;
		if (N < 2) N = 2;
		if (N > MAX_SAMPLES) N = MAX_SAMPLES;
		vec3 col = vec3(0.0);
		vec3 caW = vec3(0.0);
		for (int i = 0; i < MAX_SAMPLES; i++) {
			if (i >= N) break;
			float t = float(i) / float(N - 1);
			vec2 sUV = baseUV + dispDir * (t - 0.5);
			vec3 s = texture2D(uTex, sUV).rgb;
			vec3 w = vec3(
				exp(-pow((t - 0.00) / 0.38, 2.0)),
				exp(-pow((t - 0.50) / 0.38, 2.0)),
				exp(-pow((t - 1.00) / 0.38, 2.0))
			);
			col += s * w;
			caW += w;
		}
		col /= max(caW, vec3(0.001));

		float blurFade = 1.0 - smoothstep(0.72, 0.98, nd);
		if (uBlur > 0.01 && blurFade > 0.01) {
			vec2 blurRad = vec2(uBlur) / uRes * blurFade;
			vec3 bcol = vec3(0.0);
			float btw = 0.0;
			for (float a = 0.0; a < PI * 2.0; a += PI * 2.0 / 6.0) {
				for (float rr = 0.4; rr <= 1.001; rr += 0.3) {
					vec2 o = vec2(cos(a), sin(a)) * blurRad * rr;
					float w = 1.0 - rr * 0.38;
					bcol += texture2D(uTex, baseUV + o).rgb * w;
					btw += w;
				}
			}
			col = mix(bcol / btw, col, rimMask);
		}

		// glassy darkening toward centre (1.0 = off)
		col *= mix(uCenterShade, 1.0, smoothstep(0.0, 0.38, shapeND));

		// white nova at centre
		float r2 = shapeND * shapeND * 0.25;
		float gs = max(uNovaSize * uGlow * 0.003, 0.004);
		float nova = exp(-r2 / gs) + exp(-r2 / (gs * 7.0)) * 0.18;
		nova *= uWhiteGlow * (uGlow / 17.0) * 1.15;
		col += vec3(nova);

		// blue ring + aura
		float dC = shapeND * 0.5;
		float tR = clamp(uRingRadius, 0.1, 0.49);
		float rW = max(uRingWidth, 0.003);
		float ring = exp(-pow((dC - tR) / rW, 2.0));
		ring *= uBlueRing * (uGlow / 17.0) * 1.8;
		if (uShimmer > 0.5) ring *= sin(angle * uShimmerFreq + uTime * uShimmerSpeed) * uShimmerDepth + (1.0 - uShimmerDepth);
		float ringAura = exp(-pow((dC - tR) / (rW * 6.0), 2.0)) * 0.28 * uBlueRing * (uGlow / 17.0);
		// glow only where something is passing through: how far from the card's
		// colour (white, so 1 - min channel; under a browser's dark mode, the
		// page's dark: followPage)
		vec3 off = abs(col - uInkRef);
		float ink = max(off.r, max(off.g, off.b));
		float onContent = mix(1.0, smoothstep(0.03, 0.35, ink), uRingOnContent);
		col += uBlueColor * (ring + ringAura) * onContent;
		col += vec3(exp(-pow((dC - uRimLinePos) / max(uRimLineWidth, 0.0001), 2.0)) * uRimLine);

		outA = smoothstep(1.0, 0.93, maskND);
		return col;
	}

	void main() {
		vec3 outc = texture2D(uTex, vUv).rgb;
		float a = 0.0;
		vec3 c = discLens(uCenter, uAspect, a);
		outc = mix(outc, c, a);

		if (uVignette > 0.001) {
			vec2 vc = vUv - 0.5;
			vc.x *= uAspect;
			float d = length(vc) / max(uVignetteSize, 0.0001);
			outc *= clamp(1.0 - uVignette * smoothstep(0.5, 1.0, d), 0.0, 1.0);
		}
		gl_FragColor = vec4(outc, 1.0);
	}
`,ce=[`uDispersion`,`uBlueRing`,`uRimLine`,`uVignette`,`uZoom`,`uRimTangential`,`uRimInward`],m=e=>typeof e==`number`?new c().setHex(e,l):new c().setStyle(e,l);function h(h,g={}){let _={...p,...g.config},v={...ne,...g.lens},y={...re,...g.entry},b=g.items??[],le=g.onSelect??(()=>{}),ue=g.onActiveChange??(()=>{}),de=g.onClipPlaying??(()=>{}),fe=g.driftVelocity??(e=>e.base);if(!b.length)return{step(){},destroy(){}};let x=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,pe=y.enabled&&!x,S=!1,C=Math.max(1,h.clientWidth),w=Math.max(1,h.clientHeight),T=new d({antialias:!0,alpha:!1}),E=Math.min(window.devicePixelRatio||1,1.5);T.setPixelRatio(E),T.setSize(C,w,!1),T.setClearColor(m(_.clearColor),1);let D=T.domElement;D.style.display=`block`,D.style.position=`relative`,D.style.zIndex=`1`,D.style.width=`100%`,D.style.height=`100%`,D.style.touchAction=`pan-y`,D.style.userSelect=`none`,D.style.setProperty(`-webkit-user-select`,`none`),D.style.setProperty(`-webkit-tap-highlight-color`,`transparent`),h.appendChild(D);let me=new r,O=new s(-C/2,C/2,w/2,-w/2,-100,100);O.position.z=10;let k=[];for(;k.length<Math.max(b.length,6);){let e=k.length%b.length;k.push({item:e,tex:null,imageAspect:1,aspect:_.aspect??1})}let A=k.length,he=new te,ge=b.map(()=>null),_e=b.map(()=>null),ve=b.map(()=>null),j=null,ye=()=>_e.forEach((e,t)=>{e&&(Z&&t===Q&&!x?e.play().catch(()=>{}):e.paused||e.pause())});b.forEach((e,t)=>{if(!e.video||x)return;j||(j=document.createElement(`div`),j.setAttribute(`aria-hidden`,`true`),Object.assign(j.style,{position:`absolute`,left:`50%`,top:`50%`,width:`160px`,height:`100px`,transform:`translate(-50%, -50%)`,zIndex:`0`,pointerEvents:`none`,overflow:`hidden`}),h.insertBefore(j,D));let n=document.createElement(`video`);n.muted=n.defaultMuted=!0,n.loop=n.playsInline=!0;for(let e of[`muted`,`playsinline`,`webkit-playsinline`,`loop`])n.setAttribute(e,``);n.preload=`metadata`,n.crossOrigin=`anonymous`,Object.assign(n.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`}),n.src=e.video,j.appendChild(n),_e[t]=n;let r=()=>{if(S||ve[t]||n.readyState<2)return;let e=new i(n);e.minFilter=u,e.magFilter=u,e.generateMipmaps=!1,ge[t]?.dispose(),ge[t]=e,ve[t]=n;let r=n.videoWidth/n.videoHeight;k.forEach(n=>{n.item===t&&(n.tex=e,n.imageAspect=r)})};n.addEventListener(`loadeddata`,r),n.addEventListener(`playing`,r),n.addEventListener(`playing`,()=>{t===Q&&(de(t),xe(t))})});let be=new Set,xe=e=>{for(let t=1;t<b.length;t++){let n=(e+t)%b.length,r=_e[n];if(r){if(be.has(n)||!r.paused)return;be.add(n),r.play().then(()=>n!==Q&&r.pause(),()=>{});return}}};D.addEventListener(`webglcontextlost`,()=>j&&(j.style.visibility=`hidden`)),D.addEventListener(`webglcontextrestored`,()=>j&&(j.style.visibility=``)),b.forEach((e,t)=>{he.load(e.src,e=>{if(S||ve[t])return e.dispose();e.minFilter=ee,e.magFilter=u,e.generateMipmaps=!0,e.anisotropy=T.capabilities.getMaxAnisotropy(),ge[t]=e;let n=e.image.width/e.image.height;k.forEach(r=>{r.item===t&&(r.tex=e,r.imageAspect=n,_.aspect??(r.aspect=n))}),Ee()})});let M=()=>Math.min(_.panelH*w,_.maxPanelW*C/(_.aspect??1)),Se=()=>_.gap*M(),Ce=e=>k[e].aspect*M()+Se(),N=e=>we[e]+(Ce(e)-Se())/2,we=[],P=0,F=0,I=0,Te=0;function Ee(){let e=P;we=[];let t=0;for(let e=0;e<A;e++)we.push(t),t+=Ce(e);if(P=t,e>0&&e!==P){let t=P/e;F*=t,I*=t,Te*=t}}Ee(),F=I=Te=N(0);function De(e){let t=0,n=1/0;for(let r=0;r<A;r++){let i=Math.round((e-N(r))/P),a=Math.abs(N(r)+i*P-e);a<n&&(n=a,t=r+i*A)}return t}function Oe(e){let t=Math.floor(e/A),n=(e%A+A)%A;return N(n)+t*P}let ke=new t(1,1,24,1),L=[];for(let e=0;e<4;e++)for(let e=0;e<A;e++){let t=new n({vertexShader:ie,fragmentShader:ae,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:null},uHasMap:{value:0},uSize:{value:new o(1,1)},uTurn:{value:0},uFocal:{value:1e3},uRadius:{value:0},uCover:{value:new o(1,1)},uZoom:{value:_.imageZoom},uPlaceholder:{value:m(_.placeholder)},uBack:{value:m(_.clearColor)}}}),r=new f(ke,t);r.visible=!1,me.add(r),L.push({mesh:r,mat:t,srcIndex:e})}let Ae=new a(C*E,w*E),je=new r,Me=new s(-1,1,1,-1,0,1),R={uTex:{value:Ae.texture},uRes:{value:new o(C*E,w*E)},uCenter:{value:new o(v.posX,v.posY)},uSizeX:{value:v.sizeX},uSizeY:{value:v.sizeY},uShape:{value:+(v.shape===`square`)},uSquareRound:{value:v.squareRound},uRotation:{value:0},uAspect:{value:C/w},uZoom:{value:v.zoom},uDispersion:{value:v.dispersion},uBlur:{value:v.blur},uGlow:{value:v.glow},uWhiteGlow:{value:v.whiteGlow},uNovaSize:{value:v.novaSize},uCenterShade:{value:v.centerShade},uBlueRing:{value:v.blueRing},uRingRadius:{value:v.ringRadius},uRingWidth:{value:v.ringWidth},uShimmer:{value:v.shimmer&&!x?1:0},uShimmerFreq:{value:v.shimmerFreq},uShimmerSpeed:{value:v.shimmerSpeed},uShimmerDepth:{value:v.shimmerDepth},uTime:{value:0},uRimStart:{value:v.rimStart},uRimTangential:{value:v.rimTangential},uRimInward:{value:v.rimInward},uRimFreq1:{value:v.rimFreq1},uRimFreq2:{value:v.rimFreq2},uBlueColor:{value:m(v.blueColor)},uRingOnContent:{value:+!!v.ringOnContent},uInkRef:{value:new c(1,1,1)},uRimLine:{value:v.rimLine},uRimLinePos:{value:v.rimLinePos},uRimLineWidth:{value:v.rimLineWidth},uVignette:{value:v.vignette},uVignetteSize:{value:v.vignetteSize},uSamples:{value:v.samples}},Ne={};ce.forEach(e=>Ne[e]=R[e].value);let Pe={value:+!pe},Fe=new n({uniforms:R,vertexShader:oe,fragmentShader:se}),Ie=new f(new t(2,2),Fe);je.add(Ie);let Le=()=>{for(let e=g.backdrop??h;e;e=e.parentElement){let t=/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)/.exec(getComputedStyle(e).backgroundColor);if((t?t[4]===void 0?1:Number(t[4])/(t[5]?100:1):0)>=.5)return[t[1],t[2],t[3]].map(e=>Number(e)/255)}return null},Re=``,ze=0;function Be(e){if(e<ze)return;ze=e+1e3;let t=Le(),n=!!t&&.2126*t[0]+.7152*t[1]+.0722*t[2]<.4,r=n?t.join():`light`;if(r===Re)return;Re=r;let i=n?new c().setRGB(t[0],t[1],t[2],l):m(_.clearColor),a=n?i.clone().lerp(new c(1,1,1),.07):m(_.placeholder);T.setClearColor(i,1),L.forEach(e=>(e.mat.uniforms.uBack.value.copy(i),e.mat.uniforms.uPlaceholder.value.copy(a))),R.uInkRef.value.copy(n?i:new c(1,1,1))}Be(performance.now());let z=Array(L.length).fill(1),B=Array(L.length).fill(1),V=!1,H=null,U=[],Ve=0;function He(){U=[];let e=C/2,t=M(),n=t*2,r=1-.08*Ve;L.forEach((i,a)=>{let o=Math.floor(a/A),s=k[i.srcIndex],c=N(i.srcIndex)-F;if(c=(c%P+P)%P,c+=(o-2)*P,c>e+P&&(c-=P*4),c<-e-n||c>e+n){i.mesh.visible=!1;return}let l=1-Math.min(1,Math.abs(c)/(e*_.boostFalloff)),ee=1+_.centerBoost*l*l*(3-2*l),te=y.startScale+(1-y.startScale)*B[a],u=-(1-z[a])*w*y.fromBelow,d=t*r*ee*te,f=d*s.aspect;i.mesh.visible=!0,i.mesh.position.set(c,u,0),i.mesh.scale.set(f,d,1);let p=i.mat.uniforms;p.uSize.value.set(f,d);let ne=Math.max(-1,Math.min(1,c/(e*_.turnFalloff)));p.uTurn.value=-Math.sign(ne)*Math.abs(ne)**1.4*(_.turn*Math.PI)/180,p.uFocal.value=d*_.focal,p.uRadius.value=_.shape===`circle`?Math.min(f,d)/2:d*_.radius,s.tex&&p.uMap.value!==s.tex&&(p.uMap.value=s.tex,p.uHasMap.value=1);let re=s.aspect,ie=s.imageAspect;ie>re?p.uCover.value.set(re/ie,1):p.uCover.value.set(1,ie/re);let ae=c+e,oe=w/2-u;U.push({cx:ae,cy:oe,w:f,h:d,r:p.uRadius.value,srcIndex:i.srcIndex,poolIdx:a,x:c})})}function Ue(e,t){for(let n of U){let r=Math.max(Math.abs(e-n.cx)-n.w/2+n.r,0),i=Math.max(Math.abs(t-n.cy)-n.h/2+n.r,0);if(Math.abs(e-n.cx)<=n.w/2&&Math.abs(t-n.cy)<=n.h/2&&r*r+i*i<=n.r*n.r)return n}return null}function We(){let e=0,t=1/0;for(let n of U)Math.abs(n.x)<t&&(t=Math.abs(n.x),e=n.srcIndex);return e}let W=!1,G=null,Ge=`mouse`,Ke=0,qe=0,K=0,Je=0,q=0,Ye=0,Xe=!1,Ze=-1/0,Qe=1,J=null,$e=!1;function Y(e){Ze=performance.now(),e&&(Qe=e)}function et(e){let t=D.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}let tt=``;function nt(){let e=V?``:W?`grabbing`:$e?`pointer`:`grab`;e!==tt&&(D.style.cursor=tt=e)}function rt(e){let t=e.deltaMode===1?16:1,n=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.shiftKey?e.deltaY:0;n&&(e.preventDefault(),!V&&(I+=n*t*_.wheel,Ye=performance.now()+140,Y(Math.sign(n))))}function it(e){if(Xe=!1,!(V||W)&&(e.pointerType!==`mouse`||e.button===0)){W=!0,G=e.pointerId,Ge=e.pointerType||`mouse`;try{D.setPointerCapture(e.pointerId)}catch{}Ke=e.clientX,qe=0,K=0,Je=performance.now(),q=0,Y(0),nt()}}function at(e){if(W&&e.pointerId===G){let t=Ge===`mouse`?_.drag:_.touchDrag,n=e.clientX-Ke;Ke=e.clientX,qe+=Math.abs(n),I-=n*t,K=K*.6+-n*t*.4,Je=performance.now(),n&&Y(-Math.sign(n))}e.pointerType===`mouse`&&(J=et(e))}function X(e){if(!W||e&&G!==null&&e.pointerId!==G)return;W=!1;try{D.releasePointerCapture(G)}catch{}G=null;let t=performance.now()-Je>_.flickIdleMs?0:K;I=Oe(De(I+t/(1-_.friction))),q=0,K=0,Xe=qe>(Ge===`mouse`?_.clickSlop:_.touchClickSlop),Y(0),nt()}function ot(){J=null}function st(e){if(Xe){Xe=!1;return}if(V)return;let{x:t,y:n}=et(e),r=Ue(t,n);r&&le(k[r.srcIndex].item)}g.interactive===!1?D.style.pointerEvents=`none`:(D.addEventListener(`wheel`,rt,{passive:!1}),D.addEventListener(`pointerdown`,it),D.addEventListener(`pointermove`,at),D.addEventListener(`pointerup`,X),D.addEventListener(`pointercancel`,X),D.addEventListener(`pointerleave`,ot),D.addEventListener(`click`,st));function ct(){V=!0,Pe.value=0,z.fill(0),B.fill(0)}function lt(){H&&H.kill(),z.fill(1),B.fill(1),He();let t=U.map(e=>({x:e.x,idx:e.poolIdx}));V=!0,Pe.value=0,t.forEach(e=>{z[e.idx]=0,B[e.idx]=0});let n=e.timeline({delay:y.delay,onComplete:()=>{V=!1,nt()}}),r=y.stagger*Math.max(t.length-1,1),i=0;t.forEach(e=>{let t=Math.random()*r;i=Math.max(i,t+y.riseDuration),n.to(z,{[e.idx]:1,duration:y.riseDuration,ease:y.riseEase},t)});let a=i+y.growDelay;n.to(Pe,{value:1,duration:y.lensBloom,ease:y.lensBloomEase},a);let o=M()*(1+_.gap);t.forEach(e=>{let t=Math.round((C/2-Math.abs(e.x))/o);n.to(B,{[e.idx]:1,duration:y.growDuration,ease:y.growEase},a+Math.max(0,t)*y.growStagger)}),H=n}let Z=!1,ut=0,Q=-1;function dt(){let e=performance.now(),t=Math.min(.05,(e-ut)/1e3);ut=e,Ye&&e>Ye&&!W&&(Ye=0,I=Oe(De(I))),W||(I+=q,q*=_.friction,Math.abs(q)<.05&&(q=0),!V&&!x&&(I+=fe({idleMs:e-Ze,direction:Qe,hovering:$e,base:_.drift})*t));let n=W&&Ge!==`mouse`?_.touchEase:_.ease;F+=(I-F)*n;let r=Math.min(1,Math.abs(F-Te)/Math.max(1,_.shrinkMax));Te=F,Ve+=(r-Ve)*(r>Ve?_.shrinkAttack:_.shrinkDecay),He();let i=k[We()].item;i!==Q&&(Q=i,ue(i),ye()),$e=!!J&&!W&&Ue(J.x,J.y)!==null,nt(),R.uAspect.value=C/w,v.fitWidth&&(R.uSizeX.value=C/w/2*v.fitScale),R.uTime.value=x?0:e*.001,R.uRotation.value=(v.rotation+v.spin*e*.001)*Math.PI/180,ce.forEach(e=>R[e].value=Ne[e]*Pe.value),Be(e),T.setRenderTarget(Ae),T.render(me,O),T.setRenderTarget(null),T.render(je,Me)}let ft=!1;function $(){let t=ft&&!document.hidden&&!S;t&&!Z?(Z=!0,ut=performance.now(),e.ticker.add(dt)):!t&&Z&&(Z=!1,e.ticker.remove(dt)),ye()}let pt=new IntersectionObserver(([e])=>{ft=e.isIntersecting,$()},{rootMargin:`120px`});pt.observe(h),document.addEventListener(`visibilitychange`,$);let mt=new ResizeObserver(()=>{let e=Math.max(1,h.clientWidth),t=Math.max(1,h.clientHeight);(e!==C||t!==w)&&(C=e,w=t,T.setSize(C,w,!1),O.left=-C/2,O.right=C/2,O.top=w/2,O.bottom=-w/2,O.updateProjectionMatrix(),Ae.setSize(C*E,w*E),R.uRes.value.set(C*E,w*E),Ee())});return mt.observe(h),pe&&(g.autoEntry===!1?ct():lt()),{playEntry(){pe&&lt()},step(e){V||(q=0,I=Oe(De(I)+e),Y(e))},goTo(e){q=0;let t=De(I),n=((e-(t%A+A)%A)%A+A)%A;n>A/2&&(n-=A),n&&(I=Oe(t+n)),Y(Math.sign(n))},destroy(){S=!0,$(),pt.disconnect(),mt.disconnect(),document.removeEventListener(`visibilitychange`,$),D.removeEventListener(`wheel`,rt),D.removeEventListener(`pointerdown`,it),D.removeEventListener(`pointermove`,at),D.removeEventListener(`pointerup`,X),D.removeEventListener(`pointercancel`,X),D.removeEventListener(`pointerleave`,ot),D.removeEventListener(`click`,st),H&&H.kill(),L.forEach(e=>e.mat.dispose()),ke.dispose(),ge.forEach(e=>e&&e.dispose()),_e.forEach(e=>e&&(e.pause(),e.removeAttribute(`src`),e.load())),j?.remove(),Ie.geometry.dispose(),Fe.dispose(),Ae.dispose(),T.dispose(),D.remove()}}}export{h as createCarousel};