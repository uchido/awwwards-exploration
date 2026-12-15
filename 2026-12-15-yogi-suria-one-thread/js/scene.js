/* One Thread — WebGL scene.
   A single glowing thread runs through six chapter worlds; the camera chases
   it along a Catmull-Rom curve driven by the story scroll. Raw WebGL2, no
   dependencies: sky dome, ribbon thread (core + glow), dust, per-chapter
   landmarks (monoliths, glass frame, work panels, dune + doorway, cables),
   and a film-grade post pass (vignette, grain, chromatic aberration, flash). */
(function () {
  'use strict';

  var D = window.OT_DATA;

  /* ---------------------------------------------------------------- math */
  function v3(x, y, z) { return [x || 0, y || 0, z || 0]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function scale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function len(a) { return Math.hypot(a[0], a[1], a[2]); }
  function norm(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smoothstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  function mat4() { return new Float32Array(16); }
  function mul(out, a, b) {
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return out;
  }
  function perspective(out, fovyDeg, aspect, near, far) {
    var f = 1 / Math.tan(fovyDeg * Math.PI / 360), nf = 1 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = 2 * far * near * nf; out[15] = 0;
    return out;
  }
  function lookAt(out, eye, center, up) {
    var z = norm(sub(eye, center));
    var x = norm(cross(up, z));
    var y = cross(z, x);
    out[0] = x[0]; out[1] = y[0]; out[2] = z[0]; out[3] = 0;
    out[4] = x[1]; out[5] = y[1]; out[6] = z[1]; out[7] = 0;
    out[8] = x[2]; out[9] = y[2]; out[10] = z[2]; out[11] = 0;
    out[12] = -dot(x, eye); out[13] = -dot(y, eye); out[14] = -dot(z, eye); out[15] = 1;
    return out;
  }
  function model(out, pos, rotY, rotZ, rotX, sc) {
    var cy = Math.cos(rotY), sy = Math.sin(rotY);
    var cz = Math.cos(rotZ), sz = Math.sin(rotZ);
    var cx = Math.cos(rotX), sx = Math.sin(rotX);
    // R = Ry * Rz * Rx
    var r00 = cy * cz, r01 = cy * sz * sx - sy * cx, r02 = cy * sz * cx + sy * sx;
    var r10 = sz, r11 = cz * sx, r12 = -cz * cx;
    var r20 = -sy * cz, r21 = sy * sz * sx + cy * cx, r22 = sy * sz * cx - cy * sx;
    out[0] = r00 * sc; out[1] = r10 * sc; out[2] = r20 * sc; out[3] = 0;
    out[4] = r01 * sc; out[5] = r11 * sc; out[6] = r21 * sc; out[7] = 0;
    out[8] = r02 * sc; out[9] = r12 * sc; out[10] = r22 * sc; out[11] = 0;
    out[12] = pos[0]; out[13] = pos[1]; out[14] = pos[2]; out[15] = 1;
    return out;
  }
  function rotY(y, p) {
    var c = Math.cos(y), s = Math.sin(y);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  }

  /* -------------------------------------------------- curve (thread path) */
  var pts = D.thread;
  function catmull(p0, p1, p2, p3, t) {
    var t2 = t * t, t3 = t2 * t, o = [0, 0, 0];
    for (var k = 0; k < 3; k++) {
      var a = p1[k], b = 0.5 * (p2[k] - p0[k]);
      var c = p0[k] - 2.5 * p1[k] + 2 * p2[k] - 0.5 * p3[k];
      var d = -0.5 * p0[k] + 1.5 * p1[k] - 1.5 * p2[k] + 0.5 * p3[k];
      o[k] = a + b * t + c * t2 + d * t3;
    }
    return o;
  }
  var NS = 24; // curve samples per segment (must match data.js arc mapping)
  var samples = [], tangents = [];
  for (var i = 0; i < pts.length - 1; i++) {
    var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (var s = 0; s < NS; s++) samples.push(catmull(p0, p1, p2, p3, s / NS));
  }
  samples.push(pts[pts.length - 1]);
  var arc = [0];
  for (i = 1; i < samples.length; i++) arc.push(arc[i - 1] + len(sub(samples[i], samples[i - 1])));
  var totalLen = arc[arc.length - 1];
  for (i = 0; i < samples.length; i++) {
    var a = samples[Math.max(0, i - 1)], b = samples[Math.min(samples.length - 1, i + 1)];
    tangents.push(norm(sub(b, a)));
  }
  function curveAt(u, wantTan) {
    u = clamp(u, 0, 1);
    var target = u * totalLen, lo = 0, hi = arc.length - 1;
    while (lo < hi - 1) { var mid = (lo + hi) >> 1; if (arc[mid] <= target) lo = mid; else hi = mid; }
    var f = (target - arc[lo]) / Math.max(1e-6, arc[hi] - arc[lo]);
    var p = lerp3(samples[lo], samples[hi], f);
    if (!wantTan) return p;
    return { p: p, t: norm(lerp3(tangents[lo], tangents[hi], f)) };
  }

  /* --------------------------------------------------------- gl helpers */
  var gl, canvas, dpr = 1;
  function compile(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('[scene] shader:', gl.getShaderInfoLog(sh), src);
    }
    return sh;
  }
  function program(vs, fs) {
    var p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error('[scene] link:', gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) {
      var info = gl.getActiveUniform(p, i);
      u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name);
    }
    return { p: p, u: u };
  }
  function buf(data, target) {
    var b = gl.createBuffer();
    gl.bindBuffer(target || gl.ARRAY_BUFFER, b);
    gl.bufferData(target || gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return b;
  }
  function attrib(prog, name, b, size, stride, offset) {
    var loc = gl.getAttribLocation(prog.p, name);
    if (loc < 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride || 0, offset || 0);
  }

  var FOG_GLSL = [
    'uniform vec3 uFogColor; uniform float uFogDensity; uniform vec3 uCamPos;',
    'vec3 applyFog(vec3 col, vec3 wp){',
    '  float d = distance(wp, uCamPos);',
    '  float f = 1.0 - exp(-d * uFogDensity);',
    '  return mix(col, uFogColor, clamp(f, 0.0, 1.0));',
    '}'
  ].join('\n');

  var NOISE_GLSL = [
    'float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }',
    'float hash13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }',
    'float vnoise(vec3 p){',
    '  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  float n000 = hash13(i), n100 = hash13(i + vec3(1,0,0));',
    '  float n010 = hash13(i + vec3(0,1,0)), n110 = hash13(i + vec3(1,1,0));',
    '  float n001 = hash13(i + vec3(0,0,1)), n101 = hash13(i + vec3(1,0,1));',
    '  float n011 = hash13(i + vec3(0,1,1)), n111 = hash13(i + vec3(1,1,1));',
    '  return mix(mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y),',
    '             mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y), f.z);',
    '}',
    'float fbm(vec3 p){ float v = 0.0, a = 0.5; for(int i=0;i<4;i++){ v += a * vnoise(p); p *= 2.03; a *= 0.5; } return v; }'
  ].join('\n');

  /* ------------------------------------------------------------- shaders */
  var SKY_VS = [
    'attribute vec2 aPos;',
    'uniform vec3 uFwd, uRight, uUp; uniform float uTanF, uAspect;',
    'varying vec3 vDir;',
    'void main(){',
    '  vDir = uFwd + uRight * (aPos.x * uTanF * uAspect) + uUp * (aPos.y * uTanF);',
    '  gl_Position = vec4(aPos, 0.9999, 1.0);',
    '}'
  ].join('\n');
  var SKY_FS = [
    'precision highp float;',
    'varying vec3 vDir;',
    'uniform vec3 uSkyTop, uSkyHorizon, uSkyBottom, uNebA, uNebB, uFogColor;',
    'uniform float uNebAmt, uTime, uSkyK;',
    NOISE_GLSL,
    'void main(){',
    '  vec3 d = normalize(vDir);',
    '  float y = d.y;',
    '  vec3 col = y > 0.0 ? mix(uSkyHorizon, uSkyTop, 1.0 - exp(-y * uSkyK))',
    '                     : mix(uSkyHorizon, uSkyBottom, 1.0 - exp(y * uSkyK * 1.6));',
    '  if (uNebAmt > 0.001) {',
    '    vec3 q = d * 1.7 + vec3(uTime * 0.004, uTime * 0.001, uTime * 0.002);',
    '    float n = fbm(q * 1.4);',
    '    float neb = smoothstep(-0.1, 0.8, n); neb *= neb;',
    '    vec3 nc = mix(uNebA, uNebB, smoothstep(-0.2, 0.5, fbm(q + 4.0)));',
    '    col += nc * neb * uNebAmt * 1.5;',
    '  }',
    '  col = mix(col, uFogColor, 0.12 * (1.0 - smoothstep(0.0, 0.6, abs(y))));',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  // thread ribbon: billboarded strip around the curve
  var RIB_VS = [
    'attribute vec3 aP, aT; attribute float aSide; attribute float aU;',
    'uniform mat4 uVP; uniform vec3 uCamPos;',
    'uniform float uWidth;',
    'varying float vSide; varying float vU; varying vec3 vW;',
    'void main(){',
    '  vec3 toCam = normalize(uCamPos - aP);',
    '  vec3 side = cross(aT, toCam);',
    '  float sl = length(side);',
    '  side = sl > 1e-5 ? side / sl : vec3(1.0, 0.0, 0.0);',
    '  vec3 w = aP + side * (aSide * uWidth);',
    '  vW = w; vSide = aSide; vU = aU;',
    '  gl_Position = uVP * vec4(w, 1.0);',
    '}'
  ].join('\n');
  var RIB_CORE_FS = [
    'precision highp float;',
    'varying float vSide; varying float vU; varying vec3 vW;',
    'uniform vec3 uColor; uniform float uHead, uGain, uTime;',
    FOG_GLSL,
    'void main(){',
    '  float core = 1.0 - abs(vSide);',
    '  core = pow(core, 1.4);',
    '  float pulse = exp(-pow((vU - uHead) * 46.0, 2.0));',
    '  float shimmer = 0.82 + 0.18 * sin(vU * 240.0 + uTime * 2.0);',
    '  vec3 col = uColor * (1.35 + pulse * 3.2 * uGain) * shimmer * core;',
    '  col += vec3(1.0, 0.92, 0.85) * core * core * (0.55 + pulse * 1.4);',
    '  col = applyFog(col, vW);',
    '  gl_FragColor = vec4(col, core);',
    '}'
  ].join('\n');
  var RIB_GLOW_FS = [
    'precision highp float;',
    'varying float vSide; varying float vU; varying vec3 vW;',
    'uniform vec3 uColor; uniform float uHead, uGain, uTime;',
    FOG_GLSL,
    'void main(){',
    '  float a = 1.0 - abs(vSide);',
    '  float glow = pow(a, 2.6);',
    '  float pulse = exp(-pow((vU - uHead) * 30.0, 2.0));',
    '  vec3 col = uColor * (0.5 + pulse * 1.6 * uGain) * glow;',
    '  float fogK = 1.0 - clamp(distance(vW, uCamPos) * uFogDensity * 3.0, 0.0, 1.0);',
    '  gl_FragColor = vec4(col * fogK, glow * 0.55 * fogK);',
    '}'
  ].join('\n');

  var DUST_VS = [
    'attribute vec3 aPos; attribute vec3 aSeed;',
    'uniform mat4 uVP; uniform vec3 uCamPos; uniform float uTime, uDpr;',
    'varying float vA; varying vec3 vW;',
    'void main(){',
    '  vec3 p = aPos;',
    '  p.x += sin(uTime * (0.2 + aSeed.z * 0.3) + aSeed.x * 40.0) * 1.4;',
    '  p.y += sin(uTime * (0.15 + aSeed.z * 0.2) + aSeed.y * 40.0) * 1.1;',
    '  p.z += cos(uTime * (0.18 + aSeed.z * 0.25) + aSeed.x * 20.0) * 1.4;',
    '  vW = p;',
    '  float d = distance(p, uCamPos);',
    '  vec4 cp = uVP * vec4(p, 1.0);',
    '  gl_Position = cp;',
    '  float tw = 0.55 + 0.45 * sin(uTime * (1.0 + aSeed.z * 3.0) + aSeed.x * 90.0);',
    '  vA = tw * smoothstep(160.0, 30.0, d) * smoothstep(0.4, 3.0, d);',
    '  gl_PointSize = (1.2 + aSeed.z * 2.2) * uDpr * clamp(60.0 / max(cp.w, 1.0), 0.4, 3.0);',
    '}'
  ].join('\n');
  var DUST_FS = [
    'precision highp float;',
    'varying float vA; varying vec3 vW;',
    'uniform vec3 uColor; uniform float uAmt;',
    'void main(){',
    '  vec2 c = gl_PointCoord - 0.5;',
    '  float a = smoothstep(0.5, 0.0, length(c)) * vA * uAmt;',
    '  gl_FragColor = vec4(uColor, a);',
    '}'
  ].join('\n');

  var SOLID_VS = [
    'attribute vec3 aPos; attribute vec3 aNrm;',
    'uniform mat4 uVP, uModel;',
    'varying vec3 vN; varying vec3 vW;',
    'void main(){',
    '  vec4 w = uModel * vec4(aPos, 1.0);',
    '  vW = w.xyz;',
    '  vN = normalize(mat3(uModel) * aNrm);',
    '  gl_Position = uVP * w;',
    '}'
  ].join('\n');
  var SOLID_FS = [
    'precision highp float;',
    'varying vec3 vN; varying vec3 vW;',
    'uniform vec3 uColor, uRim, uLightDir, uLightCol;',
    'uniform float uRimAmt, uEmissive, uAlpha;',
    FOG_GLSL,
    'void main(){',
    '  vec3 n = normalize(vN);',
    '  vec3 v = normalize(uCamPos - vW);',
    '  float lam = max(dot(n, normalize(uLightDir)), 0.0);',
    '  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.4);',
    '  vec3 col = uColor * (0.22 + 0.78 * lam * uLightCol) + uRim * fres * uRimAmt + uColor * uEmissive;',
    '  col = applyFog(col, vW);',
    '  gl_FragColor = vec4(col, uAlpha);',
    '}'
  ].join('\n');

  var LINE_VS = [
    'attribute vec3 aPos; attribute float aU;',
    'uniform mat4 uVP;',
    'varying float vU; varying vec3 vW;',
    'void main(){ vU = aU; vW = aPos; gl_Position = uVP * vec4(aPos, 1.0); }'
  ].join('\n');
  var LINE_FS = [
    'precision highp float;',
    'varying float vU; varying vec3 vW;',
    'uniform vec3 uColor; uniform float uTime, uPulseSpeed, uPulseAmt;',
    FOG_GLSL,
    'void main(){',
    '  float p = fract(vU * 2.0 - uTime * uPulseSpeed);',
    '  float pulse = smoothstep(0.0, 0.06, p) * smoothstep(0.16, 0.06, p);',
    '  vec3 col = uColor * (0.55 + pulse * 5.0);',
    '  float fogK = 1.0 - clamp(distance(vW, uCamPos) * uFogDensity * 2.0, 0.0, 1.0);',
    '  gl_FragColor = vec4(col * fogK, (0.5 + pulse) * fogK);',
    '}'
  ].join('\n');

  var PANEL_VS = [
    'attribute vec3 aPos; attribute vec2 aUV;',
    'uniform mat4 uVP, uModel;',
    'varying vec2 vUV; varying vec3 vW; varying vec3 vN;',
    'void main(){',
    '  vec4 w = uModel * vec4(aPos, 1.0);',
    '  vW = w.xyz; vUV = aUV;',
    '  vN = normalize(mat3(uModel) * vec3(0.0, 0.0, 1.0));',
    '  gl_Position = uVP * w;',
    '}'
  ].join('\n');
  var PANEL_FS = [
    'precision highp float;',
    'varying vec2 vUV; varying vec3 vW; varying vec3 vN;',
    'uniform sampler2D uTex; uniform vec3 uTint, uBorder;',
    'uniform float uHover, uHasTex, uTime;',
    FOG_GLSL,
    'void main(){',
    '  vec3 tex = uHasTex > 0.5 ? texture2D(uTex, vUV).rgb : uTint;',
    '  vec3 base = mix(uTint, tex, 0.85);',
    '  float b = min(min(vUV.x, 1.0 - vUV.x), min(vUV.y, 1.0 - vUV.y));',
    '  float edge = smoothstep(0.045, 0.0, b);',
    '  float lift = 0.35 + 0.65 * uHover;',
    '  vec3 col = base * lift + uBorder * (edge * (0.5 + uHover * 1.6));',
    '  col *= 0.9 + 0.1 * sin(uTime * 1.4 + vUV.x * 6.0);',
    '  col = applyFog(col, vW);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  // threshold dune: displaced grid + glowing seam along pathX(z)
  var DUNE_VS = [
    'attribute vec3 aPos;',
    'uniform mat4 uVP, uModel;',
    'varying vec3 vL; varying vec3 vW;',
    'void main(){ vL = aPos; vec4 w = uModel * vec4(aPos, 1.0); vW = w.xyz; gl_Position = uVP * w; }'
  ].join('\n');
  var DUNE_FS = [
    'precision highp float;',
    'varying vec3 vL; varying vec3 vW;',
    'uniform vec3 uSand, uSeam, uCursor;',
    'uniform float uTime, uDoorZ;',
    NOISE_GLSL,
    FOG_GLSL,
    'float pathX(float z){ return 2.2 * sin(z * 0.045) + 0.8 * sin(z * 0.11 + 1.3); }',
    'void main(){',
    '  float n = fbm(vec3(vL.xz * 0.08, 3.0));',
    '  vec3 col = uSand * (0.55 + n * 0.7);',
    '  float dx = vL.x - pathX(vL.z);',
    '  float onRange = smoothstep(46.0, 38.0, vL.z) * smoothstep(uDoorZ - 1.0, uDoorZ + 2.0, vL.z);',
    '  float breakup = 0.55 + 0.45 * smoothstep(-0.3, 0.4, vnoise(vec3(vL.z * 0.4, uTime * 0.3, 1.0)));',
    '  float line = exp(-dx * dx / 0.05) * 2.6 + exp(-dx * dx / 2.4) * 0.5 + exp(-dx * dx / 30.0) * 0.12;',
    '  col += uSeam * line * onRange * breakup;',
    '  float cd = distance(vW, uCursor);',
    '  col += vec3(1.0, 0.3, 0.14) * exp(-cd * cd / 24.0) * 0.5;',
    '  float glint = step(0.996, hash13(floor(vL * 14.0))) * smoothstep(60.0, 6.0, distance(vW, uCamPos));',
    '  col += vec3(1.0, 0.85, 0.7) * glint * 0.6;',
    '  col = applyFog(col, vW);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  // glowing portal inside the door frame
  var PORTAL_FS = [
    'precision highp float;',
    'varying vec2 vUV; varying vec3 vW;',
    'uniform float uTime; uniform vec3 uCol;',
    NOISE_GLSL,
    FOG_GLSL,
    'void main(){',
    '  vec2 p = vUV - 0.5;',
    '  float flow = fbm(vec3(p * vec2(2.0, 5.0), uTime * 0.2)) * 0.5 + 0.5;',
    '  float veins = pow(max(1.0 - abs(fbm(vec3(p * vec2(5.0, 2.2) + flow, uTime * 0.3)) * 2.0 - 1.0), 0.0), 5.0);',
    '  float core = exp(-dot(p * vec2(2.6, 1.1), p * vec2(2.6, 1.1)) * 3.0);',
    '  float seam = exp(-p.x * p.x * 160.0) * smoothstep(0.5, 0.15, abs(p.y));',
    '  vec3 col = uCol * (0.55 + flow * 0.6 + veins * 0.8 + core * 0.9 + seam * 2.2);',
    '  float edge = min(min(vUV.x, 1.0 - vUV.x), min(vUV.y, 1.0 - vUV.y));',
    '  float a = smoothstep(0.0, 0.03, edge);',
    '  col = applyFog(col, vW);',
    '  gl_FragColor = vec4(col, a);',
    '}'
  ].join('\n');

  // soft radial glow billboard (destination / finale light)
  var GLOW_VS = [
    'attribute vec2 aPos;',
    'uniform mat4 uVP; uniform vec3 uCenter, uRight, uUp; uniform vec2 uSize;',
    'varying vec2 vUV; varying vec3 vW;',
    'void main(){',
    '  vUV = aPos * 0.5 + 0.5;',
    '  vec3 w = uCenter + uRight * (aPos.x * uSize.x) + uUp * (aPos.y * uSize.y);',
    '  vW = w;',
    '  gl_Position = uVP * vec4(w, 1.0);',
    '}'
  ].join('\n');

  var GLOW_FS = [
    'precision highp float;',
    'varying vec2 vUV; varying vec3 vW;',
    'uniform vec3 uColor; uniform float uAmt;',
    'void main(){',
    '  vec2 p = vUV * 2.0 - 1.0;',
    '  float d = length(p);',
    '  float a = pow(max(0.0, 1.0 - d), 2.6) * uAmt;',
    '  gl_FragColor = vec4(uColor * a, a);',
    '}'
  ].join('\n');

  var POST_VS = [
    'attribute vec2 aPos; varying vec2 vUV;',
    'void main(){ vUV = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }'
  ].join('\n');
  var POST_FS = [
    'precision highp float;',
    'varying vec2 vUV;',
    'uniform sampler2D uTex;',
    'uniform float uTime, uVignette, uGrain, uCA, uFlash, uExposure, uContrast, uSaturation, uAspect;',
    'uniform vec3 uFlashColor;',
    NOISE_GLSL,
    'void main(){',
    '  vec2 c = vUV - 0.5;',
    '  float r2 = dot(c, c);',
    '  vec2 off = c * r2 * uCA;',
    '  vec3 col;',
    '  col.r = texture2D(uTex, vUV + off).r;',
    '  col.g = texture2D(uTex, vUV).g;',
    '  col.b = texture2D(uTex, vUV - off).b;',
    '  col *= uExposure;',
    '  col = (col - 0.5) * uContrast + 0.5;',
    '  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));',
    '  col = mix(vec3(l), col, uSaturation);',
    '  float vig = 1.0 - uVignette * smoothstep(0.18, 0.85, r2 * 1.6);',
    '  col *= vig;',
    '  float g = hash13(vec3(gl_FragCoord.xy, fract(uTime) * 100.0)) - 0.5;',
    '  col += g * uGrain;',
    '  col = mix(col, uFlashColor, uFlash);',
    '  gl_FragColor = vec4(max(col, 0.0), 1.0);',
    '}'
  ].join('\n');

  /* ------------------------------------------------------------ geometry */
  var progSky, progRibCore, progRibGlow, progDust, progSolid, progLine, progPanel, progDune, progPortal, progGlow, progPost;
  var quadBuf, skyBuf, dustBuf, dustCount = 0;
  var ribBuf, ribSideBuf, ribUBuf, ribIdx, ribCount = 0;
  var threadTint = [1, 0.35, 0.22];

  function buildThreadRibbon() {
    var N = 1400;
    var pos = new Float32Array(N * 2 * 3);
    var tan = new Float32Array(N * 2 * 3);
    var side = new Float32Array(N * 2);
    var uu = new Float32Array(N * 2);
    var idx = new Uint16Array((N - 1) * 6);
    for (var i = 0; i < N; i++) {
      var u = i / (N - 1);
      var ct = curveAt(u, true);
      for (var k = 0; k < 2; k++) {
        var vi = i * 2 + k;
        pos[vi * 3] = ct.p[0]; pos[vi * 3 + 1] = ct.p[1]; pos[vi * 3 + 2] = ct.p[2];
        tan[vi * 3] = ct.t[0]; tan[vi * 3 + 1] = ct.t[1]; tan[vi * 3 + 2] = ct.t[2];
        side[vi] = k === 0 ? -1 : 1;
        uu[vi] = u;
      }
      if (i < N - 1) {
        var b = i * 6, a0 = i * 2;
        idx[b] = a0; idx[b + 1] = a0 + 1; idx[b + 2] = a0 + 2;
        idx[b + 3] = a0 + 1; idx[b + 4] = a0 + 3; idx[b + 5] = a0 + 2;
      }
    }
    ribCount = idx.length;
    ribBuf = buf(pos); ribTanBuf = buf(tan); ribSideBuf = buf(side); ribUBuf = buf(uu);
    ribIdx = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ribIdx);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  }
  var ribTanBuf;

  function buildDust() {
    var N = 5200;
    var pos = new Float32Array(N * 3), seed = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) {
      var u = Math.random();
      var ct = curveAt(u, true);
      var ang = Math.random() * Math.PI * 2;
      var rad = 2 + Math.pow(Math.random(), 0.6) * 26;
      var p = [
        ct.p[0] + Math.cos(ang) * rad,
        ct.p[1] + Math.sin(ang) * rad * 0.75,
        ct.p[2] + (Math.random() - 0.5) * rad
      ];
      pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2];
      seed[i * 3] = Math.random(); seed[i * 3 + 1] = Math.random(); seed[i * 3 + 2] = Math.random();
    }
    dustCount = N;
    dustBuf = buf(pos); dustSeedBuf = buf(seed);
  }
  var dustSeedBuf;

  function boxGeo(w, h, d) {
    // unit box centered, scaled by w/h/d in the model matrix; returns {pos, nrm, idx}
    var P = [], Nn = [], I = [];
    var faces = [
      [[1, 0, 0], [[.5, -.5, -.5], [.5, .5, -.5], [.5, .5, .5], [.5, -.5, .5]]],
      [[-1, 0, 0], [[-.5, -.5, .5], [-.5, .5, .5], [-.5, .5, -.5], [-.5, -.5, -.5]]],
      [[0, 1, 0], [[-.5, .5, -.5], [-.5, .5, .5], [.5, .5, .5], [.5, .5, -.5]]],
      [[0, -1, 0], [[-.5, -.5, .5], [-.5, -.5, -.5], [.5, -.5, -.5], [.5, -.5, .5]]],
      [[0, 0, 1], [[-.5, -.5, .5], [.5, -.5, .5], [.5, .5, .5], [-.5, .5, .5]]],
      [[0, 0, -1], [[.5, -.5, -.5], [-.5, -.5, -.5], [-.5, .5, -.5], [.5, .5, -.5]]]
    ];
    faces.forEach(function (f, fi) {
      var base = fi * 4;
      f[1].forEach(function (v, vi) {
        P.push(v[0] * w, v[1] * h, v[2] * d);
        Nn.push(f[0][0], f[0][1], f[0][2]);
      });
      I.push(base, base + 1, base + 2, base, base + 2, base + 3);
    });
    return { pos: new Float32Array(P), nrm: new Float32Array(Nn), idx: new Uint16Array(I) };
  }

  var world = {}; // landmark gpu resources
  var M = { vp: mat4(), proj: mat4(), view: mat4(), model: mat4(), tmp: mat4() };

  function buildLandmarks() {
    // --- memory monoliths (green world)
    var mono = { pos: [], nrm: [], idx: [], items: [] };
    var mo = D.origins.memory, my = D.yaws.memory;
    var monoPos = [
      [-6, 0, 6, 14, 0.5], [4, 0, -7, 22, -0.4], [8, 0, 4, 10, 1.1],
      [-9, 0, -3, 18, 0.7], [0, 0, 9, 8, -0.9], [12, 0, -6, 26, 0.2],
      [-3, 0, -10, 16, 1.6], [6, 0, 10, 12, -1.3]
    ];
    monoPos.forEach(function (m, mi) {
      var g = boxGeo(m[3] * 0.35, m[3], m[3] * 0.3);
      var base = mono.pos.length / 3;
      var local = rotY(my, [m[0], m[1] + m[3] / 2 - 1, m[2]]);
      for (var i = 0; i < g.pos.length; i += 3) {
        var p = rotY(m[4], [g.pos[i], g.pos[i + 1], g.pos[i + 2]]);
        mono.pos.push(local[0] + p[0] + mo[0], local[1] + p[1] + mo[1], local[2] + p[2] + mo[2]);
        var n = rotY(m[4], [g.nrm[i], g.nrm[i + 1], g.nrm[i + 2]]);
        mono.nrm.push(n[0], n[1], n[2]);
      }
      for (i = 0; i < g.idx.length; i++) mono.idx.push(g.idx[i] + base);
    });
    world.mono = {
      pos: buf(new Float32Array(mono.pos)), nrm: buf(new Float32Array(mono.nrm)),
      idx: gl.createBuffer(), count: mono.idx.length
    };
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, world.mono.idx);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mono.idx), gl.STATIC_DRAW);

    // --- refraction glass frame (lines + glass quad + portal-less)
    var fr = D.origins.refraction, fy = D.yaws.refraction;
    var W = 2.7, H = 4.5, T = 0.36;
    var corners = [
      [-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2],
      [-W / 2 + T, -H / 2 + T], [W / 2 - T, -H / 2 + T], [W / 2 - T, H / 2 - T], [-W / 2 + T, H / 2 - T]
    ];
    function fLocal(x, y) { return rotY(fy, [x, y + 4, 0]); }
    var lp = [];
    function seg(a, b) {
      var pa = fLocal(corners[a][0], corners[a][1]), pb = fLocal(corners[b][0], corners[b][1]);
      lp.push(pa[0] + fr[0], pa[1] + fr[1], pa[2] + fr[2]);
      lp.push(pb[0] + fr[0], pb[1] + fr[1], pb[2] + fr[2]);
    }
    for (i = 0; i < 4; i++) { seg(i, (i + 1) % 4); seg(4 + i, 4 + ((i + 1) % 4)); }
    // corner joins
    for (i = 0; i < 4; i++) seg(i, 4 + i);
    world.frameLines = buf(new Float32Array(lp));
    world.frameLineCount = lp.length / 3;
    // glass quad (two triangles) in local frame space, transformed on the fly via model matrix:
    world.frameCenter = (function () {
      var c = fLocal(0, 0);
      return [c[0] + fr[0], c[1] + fr[1], c[2] + fr[2]];
    })();
    world.frameYaw = fy;
    var quad = new Float32Array([-W / 2, -H / 2, 0, W / 2, -H / 2, 0, W / 2, H / 2, 0, -W / 2, -H / 2, 0, W / 2, H / 2, 0, -W / 2, H / 2, 0]);
    world.frameQuad = buf(quad);
    world.frameQuadNrm = buf(new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]));

    // --- work panels
    var wo = D.origins.work, wy = D.yaws.work;
    world.panels = [];
    var panelDefs = [
      { a: -1.15, r: 8.5, y: 4.6, tex: 'assets/media/work/1-p2p/cover.webp', tint: [0.09, 0.16, 0.4] },
      { a: -0.35, r: 7.2, y: 2.4, tex: 'assets/media/work/3-kelp/cover.webp', tint: [0.05, 0.28, 0.24] },
      { a: 0.45, r: 7.6, y: 5.2, tex: 'assets/media/work/2-redstone/2.webp', tint: [0.4, 0.05, 0.1] },
      { a: 1.2, r: 8.8, y: 2.0, tex: 'assets/media/jumper/advanced-v2-loop.mp4', tint: [0.25, 0.1, 0.45], video: true }
    ];
    var pq = new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]);
    var pu = new Float32Array([0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0]);
    world.panelQuad = buf(pq); world.panelUV = buf(pu);
    panelDefs.forEach(function (p, i) {
      var lx = Math.cos(p.a) * p.r, lz = Math.sin(p.a) * p.r;
      var wp = rotY(wy, [lx, p.y, lz]);
      world.panels.push({
        pos: [wo[0] + wp[0], wo[1] + wp[1], wo[2] + wp[2]],
        yaw: wy + p.a + Math.PI, w: 4.2, h: 2.35,
        tint: p.tint, tex: null, hasTex: 0, video: null,
        hover: 0, phase: i * 1.7, src: p.tex
      });
    });

    // --- threshold dune grid + doorway
    var to = D.origins.threshold, ty = D.yaws.threshold;
    var SEG = 72, SIZE = 340;
    var dp = [], di = [];
    for (var z = 0; z <= SEG; z++) for (var x = 0; x <= SEG; x++) {
      var lx2 = (x / SEG - 0.5) * SIZE, lz2 = (z / SEG - 0.5) * SIZE - 40;
      dp.push(lx2, duneH(lx2, lz2), lz2);
    }
    for (z = 0; z < SEG; z++) for (x = 0; x < SEG; x++) {
      var a0 = z * (SEG + 1) + x;
      di.push(a0, a0 + 1, a0 + SEG + 1, a0 + 1, a0 + SEG + 2, a0 + SEG + 1);
    }
    world.dune = { pos: buf(new Float32Array(dp)), idx: gl.createBuffer(), count: di.length };
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, world.dune.idx);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(di), gl.STATIC_DRAW);
    world.duneModel = (function () {
      var m = mat4();
      // model = translate(origin) * rotY(yaw)
      var c = Math.cos(ty), s = Math.sin(ty);
      m[0] = c; m[1] = 0; m[2] = -s; m[3] = 0;
      m[4] = 0; m[5] = 1; m[6] = 0; m[7] = 0;
      m[8] = s; m[9] = 0; m[10] = c; m[11] = 0;
      m[12] = to[0]; m[13] = to[1]; m[14] = to[2]; m[15] = 1;
      return m;
    })();

    // doorway: posts + lintel in local space
    var doorZ = D.door[2], doorY = D.door[1];
    var doorItems = [
      { l: [-1.475, doorY + 7.3 / 2, doorZ], s: [0.45, 7.3, 0.55] },
      { l: [1.475, doorY + 7.3 / 2, doorZ], s: [0.45, 7.3, 0.55] },
      { l: [0, doorY + 7.075, doorZ], s: [3.4, 0.45, 0.55] }
    ];
    world.door = [];
    doorItems.forEach(function (it) {
      var g = boxGeo(it.s[0], it.s[1], it.s[2]);
      var wp = rotY(to ? ty : 0, it.l);
      var P = [], N2 = [];
      for (var i2 = 0; i2 < g.pos.length; i2 += 3) {
        var p2 = rotY(ty, [g.pos[i2] + it.l[0], g.pos[i2 + 1] + it.l[1], g.pos[i2 + 2] + it.l[2]]);
        P.push(p2[0] + to[0], p2[1] + to[1], p2[2] + to[2]);
        var n2 = rotY(ty, [g.nrm[i2], g.nrm[i2 + 1], g.nrm[i2 + 2]]);
        N2.push(n2[0], n2[1], n2[2]);
      }
      var rec = { pos: buf(new Float32Array(P)), nrm: buf(new Float32Array(N2)), idx: gl.createBuffer(), count: g.idx.length };
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, rec.idx);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.idx, gl.STATIC_DRAW);
      world.door.push(rec);
    });
    // portal quad
    (function () {
      var w2 = 2.5, h2 = 7.0;
      var q = [];
      var uv = [];
      var quadPts = [[-w2 / 2, -h2 / 2], [w2 / 2, -h2 / 2], [w2 / 2, h2 / 2], [-w2 / 2, -h2 / 2], [w2 / 2, h2 / 2], [-w2 / 2, h2 / 2]];
      var quadUV = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      quadPts.forEach(function (p, i2) {
        var wp3 = rotY(ty, [p[0], doorY + h2 / 2 + 0.2, doorZ + 0.05]);
        q.push(wp3[0] + to[0], wp3[1] + to[1], wp3[2] + to[2]);
        uv.push(quadUV[i2][0], quadUV[i2][1]);
      });
      world.portal = { pos: buf(new Float32Array(q)), uv: buf(new Float32Array(uv)) };
    })();

    // --- network cables
    var no = D.origins.network, ny = D.yaws.network;
    var cp = [], cu = [], cphase = [];
    function cable(p0, p1, mid, segs, phase) {
      var prev = null;
      for (var t = 0; t <= segs; t++) {
        var f = t / segs;
        var a = lerp3(p0, mid, f), b = lerp3(mid, p1, f);
        var p = lerp3(a, b, f);
        var wp4 = rotY(ny, p);
        var w = [wp4[0] + no[0], wp4[1] + no[1], wp4[2] + no[2]];
        if (prev) { cp.push(prev[0], prev[1], prev[2], w[0], w[1], w[2]); cu.push((t - 1) / segs, f); cphase.push(phase, phase); }
        prev = w;
      }
    }
    var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(42);
    for (i = 0; i < 90; i++) {
      var ang = rnd() * Math.PI * 2, rad = 4 + Math.pow(rnd(), 0.7) * 34;
      var topY = 26 + rnd() * 14;
      var endY = -14 - rnd() * 10;
      var p0 = [Math.cos(ang) * rad, topY, Math.sin(ang) * rad * 1.2 - 8];
      var p1 = [Math.cos(ang + (rnd() - 0.5) * 1.4) * rad * 0.9, endY, Math.sin(ang + (rnd() - 0.5) * 1.4) * rad - 8];
      var mid = [(p0[0] + p1[0]) / 2 + (rnd() - 0.5) * 8, (p0[1] + p1[1]) / 2 - 4 - rnd() * 6, (p0[2] + p1[2]) / 2 + (rnd() - 0.5) * 8];
      cable(p0, p1, mid, 14, rnd() * 10);
    }
    world.cables = { pos: buf(new Float32Array(cp)), u: buf(new Float32Array(cu)), phase: buf(new Float32Array(cphase)), count: cu.length };

    // --- glows
    world.glowQuad = buf(new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]));
    world.originGlow = [0, -34, -3];
    world.finaletGlow = [0, 0, 0];
  }

  function duneH(x, z) {
    // JS port of the original ridge field (noise term omitted)
    function ridge(e, t, n, r, i2, a, o) {
      var s = t - n;
      return r * Math.exp(s > 0 ? -s / i2 : s / a) * Math.exp(-(e * e) / o);
    }
    var iz = -60 + 5 * Math.sin(x * 0.03) + 3 * Math.sin(x * 0.071 + 1.2);
    var n = ridge(x, z, iz, 21, 55, 13, 9000);
    n = Math.max(n, ridge(x - 40, z, -150 + 12 * Math.sin(x * 0.02), 34, 70, 18, 26000));
    n = Math.max(n, ridge(x + 120, z, -40 + 0.35 * x, 16, 40, 10, 5000));
    n = Math.max(n, ridge(x - 150, z, -20 - 0.3 * x, 14, 35, 11, 6000));
    return n;
  }

  /* ------------------------------------------------------------- textures */
  function loadTexture(src, panel, isVideo) {
    function fallback() { panel.hasTex = 0; }
    if (isVideo) {
      var v = document.createElement('video');
      v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
      v.addEventListener('loadeddata', function () {
        try {
          var t = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          panel.tex = t; panel.hasTex = 1; panel.video = v;
          v.play().catch(function () {});
        } catch (e) { fallback(); }
      });
      v.addEventListener('error', fallback);
      return;
    }
    var img = new Image();
    img.onload = function () {
      try {
        var t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        panel.tex = t; panel.hasTex = 1;
      } catch (e) { fallback(); }
    };
    img.onerror = fallback;
    img.src = src;
  }

  /* ---------------------------------------------------------------- FBO */
  var fbo = null, fboTex = null, fboDepth = null, fboW = 0, fboH = 0;
  function ensureFBO(w, h) {
    if (fboW === w && fboH === h && fbo) return;
    fboW = w; fboH = h;
    if (fbo) { gl.deleteFramebuffer(fbo); gl.deleteTexture(fboTex); gl.deleteRenderbuffer(fboDepth); }
    fboTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, fboTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    fboDepth = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, fboDepth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fboTex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, fboDepth);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  /* -------------------------------------------------------- story camera */
  var keys = D.keys;
  var fovByF = [36, 44, 48, 52, 48, 50, 46];
  var finaleCam = [
    null,
    { pos: [250, -30, 130], look: [0, -200, -160], fov: 46 },
    { pos: [130, 210, 300], look: [0, -170, -160], fov: 42 },
    { pos: [-40, 300, 140], look: [0, 130, 0], fov: 46 }
  ];

  function sample(t) {
    t = clamp(t, 0, keys.length - 1);
    var i = Math.min(keys.length - 2, Math.floor(t));
    var f = t - i;
    var k0 = keys[i], k1 = keys[i + 1];
    var u = k0.u + (k1.u - k0.u) * f;
    var sf = k0.f + (k1.f - k0.f) * f;
    var fi0 = Math.min(6, Math.floor(sf)), fi1 = Math.min(6, fi0 + 1), ff = sf - fi0;
    var fov = fovByF[fi0] + (fovByF[fi1] - fovByF[fi0]) * ff;
    return { u: u, f: sf, fov: fov, key: i, frac: f };
  }

  function chase(u, opts, out) {
    var ct = curveAt(u, true);
    var T = ct.t, P = ct.p;
    var up = [0, 1, 0];
    var U = sub(up, scale(T, dot(up, T)));
    if (len(U) < 1e-4) U = [0, 0, 1];
    U = norm(U);
    var S = norm(cross(T, U));
    var hover = opts.hover != null ? opts.hover : 0.8;
    var rider = add(P, scale(U, hover));
    out.pos = add(add(add(rider, scale(T, -(opts.back != null ? opts.back : 6))), scale(U, opts.lift != null ? opts.lift : 2.2)), scale(S, opts.side || 0));
    out.look = add(add(rider, scale(T, opts.ahead != null ? opts.ahead : 5)), scale(U, opts.lookLift != null ? opts.lookLift : 0.4));
    out.up = U;
    return out;
  }

  /* --------------------------------------------------------------- env */
  function lerpEnv(a, b, t, out) {
    function l3(x, y) { return [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]; }
    out.skyTop = l3(a.skyTop, b.skyTop);
    out.skyHorizon = l3(a.skyHorizon, b.skyHorizon);
    out.skyBottom = l3(a.skyBottom, b.skyBottom);
    out.nebA = l3(a.nebA, b.nebA);
    out.nebB = l3(a.nebB, b.nebB);
    out.nebAmt = a.nebAmt + (b.nebAmt - a.nebAmt) * t;
    out.fogColor = l3(a.fogColor, b.fogColor);
    out.fogDensity = a.fogDensity + (b.fogDensity - a.fogDensity) * t;
    out.dust = l3(a.dust, b.dust);
    out.dustAmt = a.dustAmt + (b.dustAmt - a.dustAmt) * t;
    out.vignette = a.vignette + (b.vignette - a.vignette) * t;
    out.grain = a.grain + (b.grain - a.grain) * t;
    out.exposure = a.exposure + (b.exposure - a.exposure) * t;
    out.contrast = a.contrast + (b.contrast - a.contrast) * t;
    out.saturation = a.saturation + (b.saturation - a.saturation) * t;
    out.streakTint = l3(a.streakTint, b.streakTint);
    return out;
  }
  var envA = {}, envB = {};

  /* --------------------------------------------------------------- init */
  function init(cv) {
    canvas = cv;
    gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance' })
      || canvas.getContext('webgl', { antialias: false, alpha: false, depth: true });
    if (!gl) return false;
    var isGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;

    progSky = program(SKY_VS, SKY_FS);
    progRibCore = program(RIB_VS, RIB_CORE_FS);
    progRibGlow = program(RIB_VS, RIB_GLOW_FS);
    progDust = program(DUST_VS, DUST_FS);
    progSolid = program(SOLID_VS, SOLID_FS);
    progLine = program(LINE_VS, LINE_FS);
    progPanel = program(PANEL_VS, PANEL_FS);
    progDune = program(DUNE_VS, DUNE_FS);
    progPortal = program(PANEL_VS, PORTAL_FS);
    progGlow = program(GLOW_VS, GLOW_FS);
    progPost = program(POST_VS, POST_FS);

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    quadBuf = buf(new Float32Array([-1, -1, 3, -1, -1, 3]));
    buildThreadRibbon();
    buildDust();
    buildLandmarks();

    world.panels.forEach(function (p) { loadTexture(p.src, p, p.video === true || /\.mp4$|\.webm$/.test(p.src)); });

    gl.clearColor(0, 0, 0, 1);
    gl.enable(gl.DEPTH_TEST);
    resize();
    addEventListener('resize', resize);
    return true;
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    var w = Math.floor(innerWidth * dpr), h = Math.floor(innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      canvas.style.width = innerWidth + 'px';
      canvas.style.height = innerHeight + 'px';
    }
  }

  /* -------------------------------------------------------------- frame */
  var camPos = [0, 140, 10], camLook = [0, 100, 0], camUp = [0, 1, 0], camFov = 40;
  var time = 0;
  var smoothLook = null;

  function setFogUniforms(pr, env, cam) {
    if (pr.u.uFogColor) gl.uniform3fv(pr.u.uFogColor, env.fogColor);
    if (pr.u.uFogDensity) gl.uniform1f(pr.u.uFogDensity, env.fogDensity);
    if (pr.u.uCamPos) gl.uniform3fv(pr.u.uCamPos, cam);
  }

  function render(st) {
    if (!gl) return;
    time = st.time;
    var dt = st.dt;

    /* ---- story → camera */
    var sm = sample(st.t);
    var fFloor = Math.min(6, Math.floor(sm.f));
    var env = lerpEnv(D.envs[fFloor], D.envs[Math.min(6, fFloor + 1)], sm.f - fFloor, envA);
    env.tint = lerp3(D.threadTints[fFloor], D.threadTints[Math.min(6, fFloor + 1)], sm.f - fFloor);

    // chase params
    var opts = { back: 6.4, lift: 2.3, ahead: 5.5, hover: 0.85, side: 0, lookLift: 0.4 };
    var targetPos, targetLook, targetUp = [0, 1, 0];
    var ki = sm.key, kf = sm.frac;
    var fin0 = finaleCam[ki - 51], fin1 = finaleCam[Math.min(3, ki - 50)];

    if (ki >= 51) {
      var c0 = fin0 || { pos: null };
      var c1 = fin1 || fin0;
      if (c0.pos && c1 && c1.pos) {
        targetPos = lerp3(c0.pos, c1.pos, kf);
        targetLook = lerp3(c0.look, c1.look, kf);
        camFov = c0.fov + (c1.fov - c0.fov) * kf;
      } else if (c1 && c1.pos) {
        var ch = chase(sm.u, opts, {});
        targetPos = lerp3(ch.pos, c1.pos, kf);
        targetLook = lerp3(ch.look, c1.look, kf);
        camFov = 50 + (c1.fov - 50) * kf;
      } else {
        var ch2 = chase(sm.u, opts, {});
        targetPos = ch2.pos; targetLook = ch2.look; targetUp = ch2.up;
        camFov = sm.fov;
      }
    } else {
      var ch3 = chase(sm.u, opts, {});
      targetPos = ch3.pos; targetLook = ch3.look; targetUp = ch3.up;
      camFov = sm.fov;
    }

    // damping (camera follows softly, like the original rig)
    if (!smoothLook) { camPos = targetPos; smoothLook = targetLook; }
    var k = 1 - Math.exp(-7 * dt);
    camPos = lerp3(camPos, targetPos, k);
    smoothLook = lerp3(smoothLook, targetLook, k);
    camLook = smoothLook;

    // pointer parallax + footer tilt (original: yaw .04 rad, pitch .024 rad)
    var px = st.ndc.x, py = st.ndc.y;
    var fwd = norm(sub(camLook, camPos));
    var right = norm(cross(fwd, camUp));
    var upv = cross(right, fwd);
    var yaw = -px * 0.04, pitch = -py * 0.024 - st.footerS * 0.05;
    // rotate fwd around upv by yaw, then around right by pitch
    fwd = norm([
      fwd[0] * Math.cos(yaw) + fwd[2] * Math.sin(yaw),
      fwd[1],
      -fwd[0] * Math.sin(yaw) + fwd[2] * Math.cos(yaw)
    ]);
    fwd = norm(add(fwd, scale(right, Math.tan(pitch) * 0 + Math.sin(pitch))));
    camLook = add(camPos, fwd);

    var aspect = canvas.width / Math.max(1, canvas.height);
    var fovAdj = 2 * Math.atan(Math.tan(camFov * Math.PI / 360) * Math.sqrt(Math.max(1, 1.5 / aspect))) * 180 / Math.PI;

    perspective(M.proj, fovAdj, aspect, 0.1, 4000);
    lookAt(M.view, camPos, camLook, targetUp);
    mul(M.vp, M.proj, M.view);

    /* ---- render scene to FBO */
    ensureFBO(canvas.width, canvas.height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(env.fogColor[0], env.fogColor[1], env.fogColor[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    var camFwd = norm(sub(camLook, camPos));
    var camRight = norm(cross(camFwd, targetUp));
    var camUpv = cross(camRight, camFwd);
    var tanF = Math.tan(fovAdj * Math.PI / 360);

    // sky
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(progSky.p);
    attrib(progSky, 'aPos', quadBuf, 2);
    gl.uniform3fv(progSky.u.uFwd, camFwd);
    gl.uniform3fv(progSky.u.uRight, camRight);
    gl.uniform3fv(progSky.u.uUp, camUpv);
    gl.uniform1f(progSky.u.uTanF, tanF);
    gl.uniform1f(progSky.u.uAspect, aspect);
    gl.uniform3fv(progSky.u.uSkyTop, env.skyTop);
    gl.uniform3fv(progSky.u.uSkyHorizon, env.skyHorizon);
    gl.uniform3fv(progSky.u.uSkyBottom, env.skyBottom);
    gl.uniform3fv(progSky.u.uNebA, env.nebA);
    gl.uniform3fv(progSky.u.uNebB, env.nebB);
    gl.uniform1f(progSky.u.uNebAmt, env.nebAmt);
    gl.uniform1f(progSky.u.uTime, time);
    gl.uniform1f(progSky.u.uSkyK, 3.0);
    gl.uniform3fv(progSky.u.uFogColor, env.fogColor);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST);

    // ---- landmark visibility by scene distance
    var sf = sm.f;
    var vis = function (idx, spread) { return Math.abs(sf - idx) < (spread || 1.1); };

    // threshold dune + doorway (chapter 4)
    if (vis(4, 1.35)) {
      gl.useProgram(progDune.p);
      attrib(progDune, 'aPos', world.dune.pos, 3);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, world.dune.idx);
      gl.uniformMatrix4fv(progDune.u.uVP, false, M.vp);
      gl.uniformMatrix4fv(progDune.u.uModel, false, world.duneModel);
      gl.uniform3fv(progDune.u.uSand, [0.16, 0.15, 0.14]);
      gl.uniform3fv(progDune.u.uSeam, [1.6, 0.16, 0.07]);
      gl.uniform1f(progDune.u.uTime, time);
      gl.uniform1f(progDune.u.uDoorZ, D.door[2]);
      // cursor point on ground: approximate with camera ray hitting plane y = threshold.y+10
      var rayO = camPos, rayD = camFwd;
      var planeY = D.origins.threshold[1] + 12;
      var tt = (planeY - rayO[1]) / (rayD[1] || -1e-5);
      var hit = tt > 0 && tt < 500 ? add(rayO, scale(rayD, tt)) : [1e9, 1e9, 1e9];
      gl.uniform3fv(progDune.u.uCursor, hit);
      setFogUniforms(progDune, env, camPos);
      gl.drawElements(gl.TRIANGLES, world.dune.count, gl.UNSIGNED_SHORT, 0);

      // doorway solids
      gl.useProgram(progSolid.p);
      gl.uniformMatrix4fv(progSolid.u.uVP, false, M.vp);
      gl.uniformMatrix4fv(progSolid.u.uModel, false, I4());
      gl.uniform3fv(progSolid.u.uColor, [0.03, 0.03, 0.035]);
      gl.uniform3fv(progSolid.u.uRim, [1.0, 0.35, 0.2]);
      gl.uniform1f(progSolid.u.uRimAmt, 0.5);
      gl.uniform1f(progSolid.u.uEmissive, 0.0);
      gl.uniform1f(progSolid.u.uAlpha, 1.0);
      gl.uniform3fv(progSolid.u.uLightDir, norm([0.4, 0.8, 0.35]));
      gl.uniform3fv(progSolid.u.uLightCol, [0.9, 0.92, 0.95]);
      setFogUniforms(progSolid, env, camPos);
      world.door.forEach(function (d) {
        attrib(progSolid, 'aPos', d.pos, 3);
        attrib(progSolid, 'aNrm', d.nrm, 3);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, d.idx);
        gl.drawElements(gl.TRIANGLES, d.count, gl.UNSIGNED_SHORT, 0);
      });

      // portal
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.depthMask(false);
      gl.useProgram(progPortal.p);
      attrib(progPortal, 'aPos', world.portal.pos, 3);
      attrib(progPortal, 'aUV', world.portal.uv, 2);
      gl.uniformMatrix4fv(progPortal.u.uVP, false, M.vp);
      gl.uniformMatrix4fv(progPortal.u.uModel, false, I4());
      gl.uniform1f(progPortal.u.uTime, time);
      gl.uniform3fv(progPortal.u.uCol, [1.4, 0.1, 0.04]);
      setFogUniforms(progPortal, env, camPos);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }

    // memory monoliths (chapter 1)
    if (vis(1, 1.2)) {
      gl.useProgram(progSolid.p);
      gl.uniformMatrix4fv(progSolid.u.uVP, false, M.vp);
      gl.uniformMatrix4fv(progSolid.u.uModel, false, I4());
      gl.uniform3fv(progSolid.u.uColor, [0.03, 0.05, 0.04]);
      gl.uniform3fv(progSolid.u.uRim, [0.2, 1.0, 0.45]);
      gl.uniform1f(progSolid.u.uRimAmt, 1.4);
      gl.uniform1f(progSolid.u.uEmissive, 0.05);
      gl.uniform1f(progSolid.u.uAlpha, 1.0);
      gl.uniform3fv(progSolid.u.uLightDir, norm([-0.3, 0.8, 0.4]));
      gl.uniform3fv(progSolid.u.uLightCol, [0.4, 0.8, 0.5]);
      setFogUniforms(progSolid, env, camPos);
      attrib(progSolid, 'aPos', world.mono.pos, 3);
      attrib(progSolid, 'aNrm', world.mono.nrm, 3);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, world.mono.idx);
      gl.drawElements(gl.TRIANGLES, world.mono.count, gl.UNSIGNED_SHORT, 0);
    }

    // refraction frame (chapter 2): lines + glass
    if (vis(2, 1.2)) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.depthMask(false);
      gl.useProgram(progLine.p);
      attrib(progLine, 'aPos', world.frameLines, 3);
      // aU unused but required by attrib layout: provide constant via disabled array
      var locU = gl.getAttribLocation(progLine.p, 'aU');
      if (locU >= 0) { gl.disableVertexAttribArray(locU); gl.vertexAttrib1f(locU, 0.0); }
      gl.uniformMatrix4fv(progLine.u.uVP, false, M.vp);
      gl.uniform3fv(progLine.u.uColor, [2.4, 0.7, 0.25]);
      gl.uniform1f(progLine.u.uTime, time);
      gl.uniform1f(progLine.u.uPulseSpeed, 0.0);
      gl.uniform1f(progLine.u.uPulseAmt, 0.0);
      setFogUniforms(progLine, env, camPos);
      gl.drawArrays(gl.LINES, 0, world.frameLineCount);

      // glass pane
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(progSolid.p);
      var fm = mat4();
      // frame model: rotate around its centre by yaw + wobble
      var wob = -0.2 + Math.sin(time * 0.5) * 0.02 + px * 0.06;
      var yy = world.frameYaw + 0.18 + px * 0.04;
      model(fm, world.frameCenter, yy, wob, 0, 1);
      gl.uniformMatrix4fv(progSolid.u.uVP, false, M.vp);
      gl.uniformMatrix4fv(progSolid.u.uModel, false, fm);
      gl.uniform3fv(progSolid.u.uColor, [0.75, 0.72, 0.7]);
      gl.uniform3fv(progSolid.u.uRim, [1.0, 0.6, 0.35]);
      gl.uniform1f(progSolid.u.uRimAmt, 1.2);
      gl.uniform1f(progSolid.u.uEmissive, 0.12);
      gl.uniform1f(progSolid.u.uAlpha, 0.16);
      gl.uniform3fv(progSolid.u.uLightDir, norm([0.4, 0.6, 0.7]));
      gl.uniform3fv(progSolid.u.uLightCol, [1.0, 0.8, 0.7]);
      setFogUniforms(progSolid, env, camPos);
      attrib(progSolid, 'aPos', world.frameQuad, 3);
      attrib(progSolid, 'aNrm', world.frameQuadNrm, 3);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }

    // work panels (chapter 3)
    if (vis(3, 1.2)) {
      gl.useProgram(progPanel.p);
      gl.uniformMatrix4fv(progPanel.u.uVP, false, M.vp);
      gl.uniform1f(progPanel.u.uTime, time);
      setFogUniforms(progPanel, env, camPos);
      for (var pi2 = 0; pi2 < world.panels.length; pi2++) {
        var pn = world.panels[pi2];
        // billboards toward camera with hover tilt + bob
        pn.hover = damp(pn.hover, st.hoverPanel === pi2 ? 1 : 0, 6, dt);
        var bob = Math.sin(time * 0.6 + pn.phase) * 0.14;
        var ppos = [pn.pos[0], pn.pos[1] + bob + pn.hover * 0.15, pn.pos[2]];
        // yaw so the quad faces the camera
        var toCam = sub(camPos, ppos);
        var yawP = Math.atan2(toCam[0], toCam[2]);
        var mm = mat4();
        model(mm, ppos, yawP, Math.sin(time * 0.4 + pn.phase) * 0.02, -st.ndc.y * 0.05 * pn.hover, 1);
        // scale quad
        mm[0] *= pn.w; mm[1] *= pn.w; mm[2] *= pn.w;
        mm[4] *= pn.h; mm[5] *= pn.h; mm[6] *= pn.h;
        gl.uniformMatrix4fv(progPanel.u.uModel, false, mm);
        gl.uniform3fv(progPanel.u.uTint, pn.tint);
        gl.uniform3fv(progPanel.u.uBorder, hexToRgb(D.projects[pi2].color));
        gl.uniform1f(progPanel.u.uHover, pn.hover);
        gl.uniform1f(progPanel.u.uHasTex, pn.hasTex);
        if (pn.hasTex) {
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, pn.tex);
          if (pn.video) {
            try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pn.video); } catch (e) {}
          }
          gl.uniform1i(progPanel.u.uTex, 0);
        }
        attrib(progPanel, 'aPos', world.panelQuad, 3);
        attrib(progPanel, 'aUV', world.panelUV, 2);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    }

    // network cables (chapter 5)
    if (vis(5, 1.2)) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.depthMask(false);
      gl.useProgram(progLine.p);
      attrib(progLine, 'aPos', world.cables.pos, 3);
      attrib(progLine, 'aU', world.cables.u, 1);
      // phase attribute not declared in shader — folded into aU-based timing
      gl.uniformMatrix4fv(progLine.u.uVP, false, M.vp);
      gl.uniform3fv(progLine.u.uColor, [1.8, 0.28, 0.14]);
      gl.uniform1f(progLine.u.uTime, time);
      gl.uniform1f(progLine.u.uPulseSpeed, 0.12);
      gl.uniform1f(progLine.u.uPulseAmt, 1.0);
      setFogUniforms(progLine, env, camPos);
      gl.drawArrays(gl.LINES, 0, world.cables.count);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }

    // destination / finale glows
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.useProgram(progGlow.p);
    attrib(progGlow, 'aPos', world.glowQuad, 2);
    gl.uniformMatrix4fv(progGlow.u.uVP, false, M.vp);
    gl.uniform3fv(progGlow.u.uRight, camRight);
    gl.uniform3fv(progGlow.u.uUp, camUpv);
    var glowAmt = 0.45 + smoothstep(4.6, 6, sf) * 0.6;
    gl.uniform3fv(progGlow.u.uColor, [1.5, 0.2, 0.08]);
    gl.uniform2f(progGlow.u.uSize, 46, 46);
    gl.uniform3fv(progGlow.u.uCenter, world.originGlow);
    gl.uniform1f(progGlow.u.uAmt, glowAmt * ((vis(0, 1.4) || vis(6, 2)) ? 1 : 0.25));
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.uniform3fv(progGlow.u.uCenter, world.finaletGlow);
    gl.uniform2f(progGlow.u.uSize, 150, 150);
    gl.uniform1f(progGlow.u.uAmt, smoothstep(5.2, 6, sf) * 0.7);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // dust
    gl.useProgram(progDust.p);
    attrib(progDust, 'aPos', dustBuf, 3);
    attrib(progDust, 'aSeed', dustSeedBuf, 3);
    gl.uniformMatrix4fv(progDust.u.uVP, false, M.vp);
    gl.uniform3fv(progDust.u.uCamPos, camPos);
    gl.uniform1f(progDust.u.uTime, time);
    gl.uniform1f(progDust.u.uDpr, dpr);
    gl.uniform3fv(progDust.u.uColor, env.dust);
    gl.uniform1f(progDust.u.uAmt, env.dustAmt);
    gl.drawArrays(gl.POINTS, 0, dustCount);
    gl.depthMask(true);
    gl.disable(gl.BLEND);

    // ---- thread (glow then core)
    var head = st.u + 0.02;
    var gain = 1 + 1.4 * smoothstep(5.6, 6, sf);
    var tint = env.tint;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.useProgram(progRibGlow.p);
    bindRibbon(progRibGlow);
    gl.uniform1f(progRibGlow.u.uWidth, 1.35);
    gl.uniform3fv(progRibGlow.u.uColor, tint);
    gl.uniform1f(progRibGlow.u.uHead, head);
    gl.uniform1f(progRibGlow.u.uGain, gain);
    gl.uniform1f(progRibGlow.u.uTime, time);
    setFogUniforms(progRibGlow, env, camPos);
    gl.drawElements(gl.TRIANGLES, ribCount, gl.UNSIGNED_SHORT, 0);

    gl.useProgram(progRibCore.p);
    bindRibbon(progRibCore);
    gl.uniform1f(progRibCore.u.uWidth, 0.16);
    gl.uniform3fv(progRibCore.u.uColor, tint);
    gl.uniform1f(progRibCore.u.uHead, head);
    gl.uniform1f(progRibCore.u.uGain, gain);
    gl.uniform1f(progRibCore.u.uTime, time);
    setFogUniforms(progRibCore, env, camPos);
    gl.drawElements(gl.TRIANGLES, ribCount, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true);
    gl.disable(gl.BLEND);

    /* ---- post pass to screen */
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(progPost.p);
    attrib(progPost, 'aPos', quadBuf, 2);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fboTex);
    gl.uniform1i(progPost.u.uTex, 0);
    gl.uniform1f(progPost.u.uTime, time);
    gl.uniform1f(progPost.u.uVignette, env.vignette);
    gl.uniform1f(progPost.u.uGrain, env.grain);
    gl.uniform1f(progPost.u.uCA, 0.0035 + st.flash * 0.004);
    gl.uniform1f(progPost.u.uFlash, clamp(st.flash * 0.8 + st.footerS * 0.08, 0, 1));
    gl.uniform3fv(progPost.u.uFlashColor, [1, 0.95, 0.92]);
    gl.uniform1f(progPost.u.uExposure, env.exposure);
    gl.uniform1f(progPost.u.uContrast, env.contrast);
    gl.uniform1f(progPost.u.uSaturation, env.saturation);
    gl.uniform1f(progPost.u.uAspect, aspect);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST);

    // stash for UI projections
    lastProj = { vp: M.vp.slice(), w: canvas.width, h: canvas.height };
  }

  var lastProj = null;
  var I4mat = null;
  function I4() {
    if (!I4mat) {
      I4mat = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    }
    return I4mat;
  }
  function damp(a, b, l, dt) { return b + (a - b) * Math.exp(-l * dt); }
  function hexToRgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.substr(0, 2), 16) / 255, parseInt(h.substr(2, 2), 16) / 255, parseInt(h.substr(4, 2), 16) / 255];
  }
  function bindRibbon(pr) {
    attrib(pr, 'aP', ribBuf, 3);
    attrib(pr, 'aT', ribTanBuf, 3);
    attrib(pr, 'aSide', ribSideBuf, 1);
    attrib(pr, 'aU', ribUBuf, 1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ribIdx);
    gl.uniformMatrix4fv(pr.u.uVP, false, M.vp);
  }

  /* ------------------------------------------------------- UI projections */
  function project(worldPt) {
    if (!lastProj) return null;
    var m = lastProj.vp;
    var x = worldPt[0], y = worldPt[1], z = worldPt[2];
    var cw = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (cw <= 0.0001) return null;
    var cx = (m[0] * x + m[4] * y + m[8] * z + m[12]) / cw;
    var cy = (m[1] * x + m[5] * y + m[9] * z + m[13]) / cw;
    if (cx < -1.2 || cx > 1.2 || cy < -1.2 || cy > 1.2) return null;
    return { x: (cx * 0.5 + 0.5) * innerWidth, y: (-cy * 0.5 + 0.5) * innerHeight };
  }

  function frameAnchorPositions() {
    // the five tag anchors ride the slowly rotating glass frame
    var wob = -0.2 + Math.sin(time * 0.5) * 0.02 + lastPx * 0.06;
    var yy = world.frameYaw + 0.18 + lastPx * 0.04;
    return D.frameTags.map(function (t) {
      var p = [t.local[0], t.local[1] + 4, t.local[2]];
      // rotate around frame centre (local y=4): translate to centre, rotZ, rotY, back
      var c = [0, 4, 0];
      var rel = [p[0] - c[0], p[1] - c[1], p[2] - c[2]];
      var cz = Math.cos(wob), sz = Math.sin(wob);
      var r1 = [rel[0] * cz - rel[1] * sz, rel[0] * sz + rel[1] * cz, rel[2]];
      var cy2 = Math.cos(yy), sy2 = Math.sin(yy);
      var r2 = [r1[0] * cy2 + r1[2] * sy2, r1[1], -r1[0] * sy2 + r1[2] * cy2];
      var fr = D.origins.refraction;
      var w = rotY(D.yaws.refraction, [r2[0] + c[0], r2[1] + c[1], r2[2] + c[2]]);
      return [fr[0] + w[0], fr[1] + w[1], fr[2] + w[2]];
    });
  }
  var lastPx = 0;

  function panelScreen(i) {
    var p = world.panels[i];
    if (!p) return null;
    var bob = Math.sin(time * 0.6 + p.phase) * 0.14;
    return project([p.pos[0], p.pos[1] + bob, p.pos[2]]);
  }

  function raycastPanel(mx, my) {
    if (!lastProj) return -1;
    // build camera ray from screen coords
    var aspect = canvas.width / Math.max(1, canvas.height);
    var fovAdj = camFov;
    var ndcX = (mx / innerWidth) * 2 - 1;
    var ndcY = -((my / innerHeight) * 2 - 1);
    var fwd = norm(sub(camLook, camPos));
    var right = norm(cross(fwd, [0, 1, 0]));
    var up = cross(right, fwd);
    var tanF = Math.tan(fovAdj * Math.PI / 360);
    // NOTE: fovAdj used for UI ray is the un-adjusted one; close enough for picking
    var dir = norm(add(add(fwd, scale(right, ndcX * tanF * aspect)), scale(up, ndcY * tanF)));
    var best = -1, bestT = 1e9;
    for (var i = 0; i < world.panels.length; i++) {
      var p = world.panels[i];
      var bob = Math.sin(time * 0.6 + p.phase) * 0.14;
      var c = [p.pos[0], p.pos[1] + bob, p.pos[2]];
      var toCam = norm(sub(camPos, c));
      var n = toCam; // plane normal faces camera
      var denom = dot(dir, n);
      if (Math.abs(denom) < 1e-5) continue;
      var tHit = dot(sub(c, camPos), n) / denom;
      if (tHit < 0.5 || tHit > 400) continue;
      var hit = add(camPos, scale(dir, tHit));
      var rel = sub(hit, c);
      var rightP = norm(cross([0, 1, 0], n));
      var upP = cross(n, rightP);
      var lx = dot(rel, rightP), ly = dot(rel, upP);
      if (Math.abs(lx) < p.w / 2 && Math.abs(ly) < p.h / 2 && tHit < bestT) { bestT = tHit; best = i; }
    }
    return best;
  }

  window.OTScene = {
    init: init,
    render: render,
    sample: sample,
    project: project,
    frameAnchorPositions: frameAnchorPositions,
    panelScreen: panelScreen,
    raycastPanel: raycastPanel,
    setPointer: function (px) { lastPx = px; },
    get camera() { return { pos: camPos, look: camLook, fov: camFov }; },
    get panels() { return world.panels || []; }
  };
})();
