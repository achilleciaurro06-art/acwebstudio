import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/**
 * Floating geometric void: glass and metal blocks suspended in black space.
 * The blocks live at fixed world positions; scrolling only moves the camera
 * along a short, eased path, so every object keeps its place in space.
 */

export type Quality = "high" | "lite";

type MatKey = "purpleGlass" | "blueGlass" | "violet" | "dark";
type Kind = "cube" | "prism" | "slab" | "frame" | "stack";

type Spec = {
  kind: Kind;
  mat: MatKey;
  pos: [number, number, number];
  size: [number, number, number];
  rot: [number, number, number];
  lite?: boolean;
};

// Composition: focal mass to the right of the headline, satellites at depth,
// a few blocks cut by the frame edges, and open negative space on the left.
const SPECS: Spec[] = [
  { kind: "cube", mat: "purpleGlass", pos: [3.5, 0.6, 0], size: [2.5, 2.5, 2.5], rot: [0.55, 0.72, 0.18], lite: true },
  { kind: "prism", mat: "blueGlass", pos: [6.3, -1.0, -3], size: [1.15, 3.9, 1.15], rot: [0.12, 0.5, -0.16], lite: true },
  { kind: "slab", mat: "dark", pos: [1.4, -3.05, -1.6], size: [3.4, 0.32, 2.1], rot: [0.32, -0.42, 0.1], lite: true },
  { kind: "cube", mat: "violet", pos: [1.05, 2.75, 1.4], size: [0.7, 0.7, 0.7], rot: [0.8, 0.3, 0.4], lite: true },
  { kind: "frame", mat: "purpleGlass", pos: [6.9, 3.0, -5.2], size: [2.6, 2.6, 0.36], rot: [0.25, -0.5, 0.3] },
  { kind: "cube", mat: "dark", pos: [-7.6, 3.4, -6], size: [1.8, 1.8, 1.8], rot: [0.4, 0.9, 0.2], lite: true },
  { kind: "cube", mat: "blueGlass", pos: [-4.9, -3.6, -2.2], size: [1.1, 1.1, 1.1], rot: [0.6, 0.2, 0.5], lite: true },
  { kind: "stack", mat: "dark", pos: [9.6, -3.4, -8], size: [1.4, 1.4, 1.4], rot: [0.1, 0.6, 0] },
  { kind: "prism", mat: "purpleGlass", pos: [-9.4, -1.2, -10], size: [0.55, 4.6, 0.55], rot: [0.05, 0.3, 0.22] },
  { kind: "cube", mat: "blueGlass", pos: [-3.2, 4.4, -16], size: [3.0, 3.0, 3.0], rot: [0.5, 0.4, 0.1] },
  { kind: "frame", mat: "dark", pos: [2.4, -1.4, -14], size: [3.2, 3.2, 0.4], rot: [-0.2, 0.7, 0.15] },
  { kind: "slab", mat: "violet", pos: [7.4, 4.6, -12], size: [2.6, 0.26, 2.6], rot: [0.5, 0.3, -0.2] },
  { kind: "cube", mat: "purpleGlass", pos: [-1.4, -5.6, -7], size: [1.4, 1.4, 1.4], rot: [0.3, 0.8, 0.6], lite: true },
  { kind: "cube", mat: "blueGlass", pos: [4.9, 2.4, 3.2], size: [0.48, 0.48, 0.48], rot: [0.2, 0.5, 0.9] },
  { kind: "slab", mat: "blueGlass", pos: [-6.2, -7.2, -9], size: [2.8, 0.3, 1.6], rot: [0.4, 0.6, -0.3] },
  { kind: "cube", mat: "violet", pos: [4.2, -7.4, -4], size: [0.9, 0.9, 0.9], rot: [0.7, 0.1, 0.3] },
];

// Camera path across the page (0 = top, 1 = bottom). Gentle, never a fly-through.
const CAM = [
  { p: [0, 0, 12], look: [0.6, 0, 0] },
  { p: [-1.2, -1.4, 10.8], look: [0.4, -1.2, -3] },
  { p: [1.1, -3.0, 9.6], look: [-0.4, -2.6, -6] },
  { p: [0.2, -4.6, 9.0], look: [0.2, -4.2, -8] },
] as const;

export function createVoid(container: HTMLElement, quality: Quality, reducedMotion: boolean) {
  const lite = quality === "lite";
  const renderer = new THREE.WebGLRenderer({
    antialias: !lite,
    alpha: false,
    powerPreference: lite ? "low-power" : "high-performance",
  });
  let dpr = Math.min(window.devicePixelRatio, lite ? 1.25 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x05070c, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070c);

  // Studio environment of emissive light strips: this is what draws the
  // blue and violet edge reflections on glass and metal.
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x000000);
  const strip = (w: number, h: number, hex: string, k: number, pos: number[], rot: number[]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide }),
    );
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rot[0], rot[1], rot[2]);
    envScene.add(m);
  };
  strip(5, 16, "#2f62ff", 2.6, [-9, 0, 2], [0, Math.PI / 2, 0]);
  strip(5, 16, "#7a3cff", 2.2, [9, 1, -2], [0, -Math.PI / 2, 0]);
  strip(18, 0.7, "#dbe8ff", 2.4, [0, 8, 0], [Math.PI / 2, 0, 0]);
  strip(12, 0.5, "#5b7dff", 1.4, [0, -7, -3], [-Math.PI / 2, 0, 0]);
  strip(0.6, 12, "#b9a2ff", 2.2, [3, 0, -9], [0, 0, 0]);
  strip(0.5, 12, "#5fc4ff", 1.8, [-4, 0, 9], [0, Math.PI, 0]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.035);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 1;
  pmrem.dispose();

  const glass = (color: string, attenuation: string, glow: string) =>
    new THREE.MeshPhysicalMaterial({
      color,
      metalness: 0,
      roughness: 0.06,
      transmission: lite ? 0 : 1,
      thickness: 1.5,
      ior: 1.48,
      attenuationColor: new THREE.Color(attenuation),
      attenuationDistance: 1.7,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      specularIntensity: 1,
      envMapIntensity: lite ? 1.8 : 1.15,
      emissive: new THREE.Color(glow),
      emissiveIntensity: lite ? 0.5 : 0.32,
      transparent: lite,
      opacity: lite ? 0.62 : 1,
    });

  const mats: Record<MatKey, THREE.MeshPhysicalMaterial> = {
    purpleGlass: glass("#b892ff", "#4b14a8", "#3a1590"),
    blueGlass: glass("#9cb8ff", "#1a3cff", "#10307f"),
    violet: new THREE.MeshPhysicalMaterial({
      color: "#6a3dff",
      metalness: 1,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
    }),
    dark: new THREE.MeshPhysicalMaterial({
      color: "#0d0f18",
      metalness: 1,
      roughness: 0.24,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.3,
    }),
  };

  const seg = lite ? 3 : 5;
  const geometries: THREE.BufferGeometry[] = [];
  const box = (w: number, h: number, d: number) => {
    const r = Math.min(w, h, d) * 0.08;
    const g = new RoundedBoxGeometry(w, h, d, seg, r);
    geometries.push(g);
    return g;
  };
  const frame = (w: number, h: number, d: number) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, -h / 2).lineTo(w / 2, -h / 2).lineTo(w / 2, h / 2).lineTo(-w / 2, h / 2).lineTo(-w / 2, -h / 2);
    const iw = w * 0.32;
    const ih = h * 0.32;
    const hole = new THREE.Path();
    hole.moveTo(-iw, -ih).lineTo(-iw, ih).lineTo(iw, ih).lineTo(iw, -ih).lineTo(-iw, -ih);
    s.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: d,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: lite ? 2 : 4,
      curveSegments: 1,
    });
    g.center();
    geometries.push(g);
    return g;
  };

  type Item = { obj: THREE.Object3D; base: THREE.Vector3; rot: THREE.Euler; ph: number; sp: number; amp: number; spin: THREE.Vector3 };
  const items: Item[] = [];
  const rand = mulberry32(7);
  const specs = lite ? SPECS.filter((s) => s.lite) : SPECS;
  const narrow = container.clientWidth / Math.max(container.clientHeight, 1) < 0.8;

  for (const s of specs) {
    let obj: THREE.Object3D;
    const [w, h, d] = s.size;
    if (s.kind === "frame") obj = new THREE.Mesh(frame(w, h, d), mats[s.mat]);
    else if (s.kind === "stack") {
      const g = new THREE.Group();
      [
        [1, 0, 0, 0],
        [0.72, 0.42, 1.06, 0.2],
        [0.5, -0.3, 1.86, -0.1],
      ].forEach(([k, ox, oy, oz], i) => {
        const m = new THREE.Mesh(box(w * k, h * k, d * k), i === 1 ? mats.violet : mats[s.mat]);
        m.position.set(ox, oy, oz);
        m.rotation.y = i * 0.35;
        g.add(m);
      });
      obj = g;
    } else obj = new THREE.Mesh(box(w, h, d), mats[s.mat]);

    const base = new THREE.Vector3(...s.pos);
    // On portrait screens, pull the outer blocks in and push them back so the
    // composition still frames the text column.
    if (narrow) base.set(base.x * 0.5, base.y * 1.1 + 1.2, base.z - 3);
    obj.position.copy(base);
    obj.rotation.set(...s.rot);
    scene.add(obj);
    items.push({
      obj,
      base,
      rot: new THREE.Euler(...s.rot),
      ph: rand() * Math.PI * 2,
      sp: 0.08 + rand() * 0.07,
      amp: 0.12 + rand() * 0.2,
      spin: new THREE.Vector3((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.04),
    });
  }

  // Two coloured rim lights that slowly trade intensity as the page scrolls.
  const key = new THREE.DirectionalLight("#5b8cff", 2.2);
  key.position.set(-6, 5, 6);
  const rim = new THREE.DirectionalLight("#9a6bff", 2.4);
  rim.position.set(7, -2, -4);
  scene.add(key, rim, new THREE.AmbientLight("#1a2440", 0.4));

  const camera = new THREE.PerspectiveCamera(narrow ? 46 : 35, 1, 0.1, 100);
  const camPath = new THREE.CatmullRomCurve3(CAM.map((c) => new THREE.Vector3(...c.p)));
  const lookPath = new THREE.CatmullRomCurve3(CAM.map((c) => new THREE.Vector3(...c.look)));
  const camPos = camPath.getPoint(0);
  const camLook = lookPath.getPoint(0);
  camera.position.copy(camPos);
  camera.lookAt(camLook);

  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    needsRender = true;
  };

  let scroll = 0;
  let scrollTarget = 0;
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  let needsRender = true;
  let raf = 0;
  let running = true;
  let last = performance.now();
  let t = 0;
  let slow = 0;
  const target = new THREE.Vector3();
  const look = new THREE.Vector3();

  const frameStep = (now: number) => {
    raf = requestAnimationFrame(frameStep);
    const dt = THREE.MathUtils.clamp((now - last) / 1000, 0, 0.1);
    last = now;
    if (!running || container.clientWidth === 0 || container.clientHeight === 0) return;
    if (reducedMotion && !needsRender) return;
    // Lite mode renders at ~30 fps.
    if (lite && dt < 1 / 40 && !needsRender) {
      last = now - dt * 1000;
      return;
    }

    if (!reducedMotion) t += dt;
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 2.2);
    scroll = THREE.MathUtils.clamp(scroll + (scrollTarget - scroll) * ease, 0, 1);
    if (!Number.isFinite(scroll)) scroll = scrollTarget;
    pointer.lerp(pointerTarget, reducedMotion ? 1 : 1 - Math.exp(-dt * 1.6));

    camPath.getPoint(scroll, target);
    lookPath.getPoint(scroll, look);
    target.x += pointer.x * 0.35;
    target.y += pointer.y * 0.22;
    camera.position.copy(target);
    camera.lookAt(look);

    for (const it of items) {
      it.obj.position.set(
        it.base.x + Math.sin(t * it.sp + it.ph) * it.amp * 0.5,
        it.base.y + Math.sin(t * it.sp * 1.3 + it.ph * 1.7) * it.amp,
        it.base.z + Math.cos(t * it.sp * 0.7 + it.ph) * it.amp * 0.4,
      );
      it.obj.rotation.set(it.rot.x + t * it.spin.x, it.rot.y + t * it.spin.y, it.rot.z + t * it.spin.z);
    }

    // Lighting drifts from electric blue (top) to violet (bottom).
    key.intensity = 2.4 - scroll * 1.0;
    rim.intensity = 1.8 + scroll * 1.4;
    scene.environmentRotation.set(0, scroll * 0.9 + Math.sin(t * 0.03) * 0.15, 0);

    renderer.render(scene, camera);
    needsRender = false;

    // Adaptive quality: drop to 1x resolution if frames run long.
    if (!lite && !reducedMotion) {
      slow = dt > 0.028 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 90) {
        slow = 0;
        if (dpr > 1) {
          dpr = 1;
          renderer.setPixelRatio(1);
          resize();
        }
      }
    }
  };

  const onVisibility = () => {
    running = !document.hidden;
    last = performance.now();
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(frameStep);

  return {
    canvas: renderer.domElement,
    setScroll(progress: number) {
      if (!Number.isFinite(progress)) return;
      scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
      needsRender = true;
    },
    setPointer(x: number, y: number) {
      pointerTarget.set(x, y);
      needsRender = true;
    },
    setActive(active: boolean) {
      running = active && !document.hidden;
      last = performance.now();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      geometries.forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
      envRT.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
