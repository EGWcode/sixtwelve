// Hero scene: a liquid chrome sculpture inside the brand's ripple field.
// Loaded after first paint. Pauses off-screen and in hidden tabs.
import * as THREE from 'three';

const NOISE = /* glsl */`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export function initHero(host, { reduced = false } = {}) {
  const small = Math.min(innerWidth, innerHeight) < 700 || innerWidth < 760;
  let renderer;
  try {
    // MSAA only on 1x screens; on retina the extra pixels already smooth the edges
    renderer = new THREE.WebGLRenderer({ antialias: devicePixelRatio < 1.5, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.25 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // --- Studio environment: black room, machined light strips, one Signal kicker
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x010101);
  const strip = (w, h, hex, k, pos, rot) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.rotation.set(...rot); env.add(m);
  };
  strip(14, 2.6, 0xffffff, 6, [0, 6, 0], [Math.PI / 2, 0, 0]);
  strip(3.2, 12, 0xffffff, 3.2, [-7, 0, 1.5], [0, Math.PI / 2, 0]);
  strip(0.6, 12, 0xffffff, 4, [7, 1, -1.5], [0, -Math.PI / 2, 0]);
  strip(16, 0.3, 0xd7ff3c, 1.4, [0, -4.5, -4], [-Math.PI / 3, 0, 0]);
  strip(12, 5, 0xe8e8ea, 0.7, [0, -1, -9], [0, 0, 0]);
  strip(5, 4, 0xffffff, 2.2, [4, 1, 8], [0, Math.PI, 0]);
  strip(16, 6, 0x9a9a9e, 0.35, [0, -6, 0], [-Math.PI / 2, 0, 0]);
  scene.environment = pmrem.fromScene(env, 0.035).texture;

  // --- Chrome sculpture
  const U = {
    uTime: { value: 0 }, uAmp: { value: 0.4 }, uFreq: { value: 0.72 }, uR: { value: 1.18 },
    uPointer: { value: new THREE.Vector3(0, 0, 1) }, uPull: { value: 0 },
  };
  // Standard (not Physical) material: same chrome look, without the clearcoat's second lighting pass
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.1 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uTime,uAmp,uFreq,uR,uPull;uniform vec3 uPointer;
${NOISE}
vec3 dispP(vec3 p){
  float n=snoise(p*uFreq+vec3(0.,uTime*.16,uTime*.11))*uAmp;
  n+=snoise(p*uFreq*1.9-vec3(uTime*.07))*uAmp*.22;
  float d=distance(p,uPointer);
  n+=uPull*exp(-d*d*5.);
  return p*uR*(1.+n);
}`)
      .replace('#include <beginnormal_vertex>', `
vec3 p0=normalize(position);
vec3 ref=abs(p0.y)>.98?vec3(1.,0.,0.):vec3(0.,1.,0.);
vec3 tg=normalize(cross(p0,ref));vec3 bt=normalize(cross(p0,tg));
vec3 d0=dispP(p0);
vec3 d1=dispP(normalize(p0+tg*.01));
vec3 d2=dispP(normalize(p0+bt*.01));
vec3 objectNormal=normalize(cross(d1-d0,d2-d0));
if(dot(objectNormal,p0)<0.)objectNormal=-objectNormal;
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif`)
      .replace('#include <begin_vertex>', 'vec3 transformed=d0;');
  };
  const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1, small ? 28 : 44), mat);
  const rig = new THREE.Group();
  rig.add(blob);
  scene.add(rig);

  // --- Ripple field: concentric rings in one draw call
  const RINGS = small ? 22 : 30, SEG = small ? 480 : 720; // fine enough that ripples curve instead of kinking
  const pos = new Float32Array(RINGS * SEG * 2 * 3);
  const rad = new Float32Array(RINGS * SEG * 2);
  let k = 0, kr = 0;
  for (let r = 0; r < RINGS; r++) {
    const R = 1.75 + r * 0.21 + Math.pow(r / RINGS, 2) * 2.2;
    for (let s = 0; s < SEG; s++) {
      for (const t of [s, s + 1]) {
        const a = (t / SEG) * Math.PI * 2;
        pos[k++] = Math.cos(a) * R; pos[k++] = Math.sin(a) * R; pos[k++] = 0;
        rad[kr++] = r / (RINGS - 1);
      }
    }
  }
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  rg.setAttribute('aRing', new THREE.BufferAttribute(rad, 1));
  const RU = { uTime: { value: 0 }, uReveal: { value: 0 }, 
    // pointer wake: xy = eased position on the ring plane, z = eased strength
    uWake: { value: new THREE.Vector3(0, 0, 0) },
    // click ripples: xy = origin, z = start time. A small pool, so a new one never cuts off the last
    uHits: { value: Array.from({ length: 4 }, () => new THREE.Vector3(0, 0, -99)) },
  };
  const rmat = new THREE.ShaderMaterial({
    uniforms: RU, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      uniform float uTime,uReveal;uniform vec3 uWake;uniform vec3 uHits[4];attribute float aRing;varying float vA;
      void main(){
        vec3 p=position;float r=length(p.xy);
        float z=sin(r*2.4-uTime*1.3)*.07*smoothstep(1.6,3.,r);
        vec2 w=p.xy-uWake.xy;float d=sqrt(dot(w,w)+.12);
        z+=uWake.z*(.15*exp(-d*d*.22)+.085*sin(d*2.5-uTime*2.4)*exp(-d*.32));
        for(int i=0;i<4;i++){
          float age=max(0.,uTime-uHits[i].z);vec2 h=p.xy-uHits[i].xy;
          float q=sqrt(dot(h,h)+.06)-age*2.4;
          z+=.17*cos(q*2.6)*exp(-q*q*.5)*smoothstep(0.,.35,age)*exp(-age*1.1);
        }
        p.z+=z;
        float show=smoothstep(aRing-.08,aRing,uReveal);
        vA=show*(1.-aRing*.82)*(.55+z*2.2);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader: /* glsl */`
      varying float vA;
      void main(){gl_FragColor=vec4(vec3(.96),clamp(vA,0.,1.)*.42);}`,
  });
  const rings = new THREE.LineSegments(rg, rmat);
  rings.rotation.x = -1.12;
  rings.position.z = -0.4;
  rig.add(rings);

  // --- Layout + input
  let W = 1, H = 1;
  const layout = () => {
    W = host.clientWidth; H = host.clientHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    const narrow = W < 860;
    const short = Math.min(1, Math.max(0.68, H / 900));
    rig.position.set(narrow ? 0 : 1.95 * Math.min(1.3, camera.aspect / 1.6), narrow ? 1.25 : 0.55 + (1 - short) * 2.2, 0);
    rig.scale.setScalar(narrow ? Math.min(0.82, camera.aspect * 1.25) : 0.9 * short);
  };
  layout();
  const ro = new ResizeObserver(layout); ro.observe(host);

  const ptr = { x: 0, y: 0, tx: 0, ty: 0, mx: 0, my: 0, near: 0, inside: false };
  const wake = { x: 0, y: 0, mx: 0, my: 0, tx: 0, ty: 0, s: 0, ms: 0, live: false };
  let hitSlot = 0;
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane();
  const hitPoint = new THREE.Vector3();
  // scratch objects reused every frame, so the loop allocates nothing
  const qInv = new THREE.Quaternion(), bp = new THREE.Vector3();
  let scrollYc = scrollY;
  addEventListener('scroll', () => { scrollYc = scrollY; }, { passive: true });
  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.ty = -((e.clientY - r.top) / r.height) * 2 + 1;
    ptr.inside = Math.abs(ptr.tx) <= 1 && Math.abs(ptr.ty) <= 1;
  };
  const ringN = new THREE.Vector3(), ringP = new THREE.Vector3(), ringQ = new THREE.Quaternion();
  // project the pointer onto the ring plane, in ring space; null when it points past the horizon
  const onRings = () => {
    rings.updateWorldMatrix(true, false);
    ringN.set(0, 0, 1).applyQuaternion(rings.getWorldQuaternion(ringQ));
    plane.setFromNormalAndCoplanarPoint(ringN, rings.getWorldPosition(ringP));
    ray.setFromCamera({ x: ptr.tx, y: ptr.ty }, camera);
    if (!ray.ray.intersectPlane(plane, hitPoint)) return null;
    rings.worldToLocal(hitPoint).z = 0;
    return hitPoint.clampLength(0, 9);
  };
  const ripple = () => {
    const p = onRings();
    if (p) RU.uHits.value[hitSlot++ % 4].set(p.x, p.y, RU.uTime.value);
  };
  addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { ptr.inside = false; });
  // a lifted finger has no hover, so let the wake settle
  const onLift = (e) => { if (e.pointerType !== 'mouse') ptr.inside = false; };
  addEventListener('pointerup', onLift, { passive: true });
  addEventListener('pointercancel', onLift, { passive: true });
  host.closest('section')?.addEventListener('pointerdown', (e) => { onMove(e); ripple(); });

  // --- Loop
  let running = false, visible = true, raf = 0, t0 = performance.now(), intro = 0;
  const clock = { t: 0 };
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
    clock.t += dt;
    intro = Math.min(1, intro + dt / 2.4);
    const ei = 1 - Math.pow(1 - intro, 4);

    // two-stage easing, timed in seconds: eases in as well as out, same feel at 60 and 120 Hz
    const ease = (rate) => 1 - Math.exp(-dt * rate);
    const e1 = ease(7);
    ptr.mx += (ptr.tx - ptr.mx) * e1; ptr.my += (ptr.ty - ptr.my) * e1;
    ptr.x += (ptr.mx - ptr.x) * e1; ptr.y += (ptr.my - ptr.y) * e1;
    // pointer proximity to the sculpture in screen space
    bp.copy(rig.position).project(camera);
    const dist = Math.hypot((ptr.tx - bp.x) * camera.aspect, ptr.ty - bp.y);
    const near = Math.max(0, 1 - dist / 0.55);
    ptr.near += (near - ptr.near) * ease(5);
    U.uPointer.value.set(ptr.x - bp.x, ptr.y - bp.y, 0.7).normalize()
      .applyQuaternion(qInv.copy(blob.quaternion).invert());
    U.uPull.value = 0.2 * ptr.near;

    // the wake glides after the pointer and swells or settles, never switching on or off
    const on = ptr.inside ? onRings() : null;
    if (on) {
      wake.tx = on.x; wake.ty = on.y;
      if (!wake.live) { wake.x = wake.mx = on.x; wake.y = wake.my = on.y; wake.live = true; }
    }
    const e2 = ease(8), e3 = ease(4);
    wake.mx += (wake.tx - wake.mx) * e2; wake.my += (wake.ty - wake.my) * e2;
    wake.x += (wake.mx - wake.x) * e2; wake.y += (wake.my - wake.y) * e2;
    wake.ms += ((on ? 1 : 0) - wake.ms) * e3; wake.s += (wake.ms - wake.s) * e3;
    if (!on && wake.s < 0.004) wake.live = false;
    RU.uWake.value.set(wake.x, wake.y, wake.s);

    const sy = Math.min(1.4, scrollYc / Math.max(1, H));
    U.uTime.value = clock.t; RU.uTime.value = clock.t;
    U.uAmp.value = 0.14 + (1 - ei) * 0.3 + sy * 0.1;
    RU.uReveal.value = ei * 1.1;
    blob.scale.setScalar(0.72 + ei * 0.28 + sy * 0.15);
    blob.rotation.y += dt * 0.12;
    blob.rotation.x = ptr.y * 0.25;
    rig.rotation.y = ptr.x * 0.18;
    rig.rotation.x = -ptr.y * 0.08 + sy * 0.35;
    camera.position.y = -sy * 1.6;
    camera.lookAt(0, -sy * 1.2, 0);
    renderer.render(scene, camera);
  };
  const start = () => { if (!running && visible && !document.hidden) { running = true; t0 = performance.now(); raf = requestAnimationFrame(tick); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  if (reduced) {
    intro = 1; U.uAmp.value = 0.14; RU.uReveal.value = 1.1; clock.t = 4;
    U.uTime.value = 4; RU.uTime.value = 4;
    const still = () => { renderer.render(scene, camera); };
    still(); new ResizeObserver(still).observe(host);
    return { destroy() { ro.disconnect(); renderer.dispose(); } };
  }

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { rootMargin: '0px' });
  io.observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
  return { destroy() { stop(); io.disconnect(); ro.disconnect(); renderer.dispose(); } };
}
