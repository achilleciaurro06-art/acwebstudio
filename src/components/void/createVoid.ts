import * as THREE from "three";

/**
 * Crystal void: chamfered optical-glass blocks suspended in black space.
 * The glass itself is colourless: violet and blue come only from the light
 * around it (environment strips, coloured point lights) and from faint light
 * columns far behind, which the crystals refract and split.
 * Objects keep fixed world positions; scrolling only moves the camera.
 */

export type Quality = "high" | "lite";

type MatKey = "clear" | "indigo";
type Kind = "block" | "frame" | "cluster";

type Spec = {
  kind: Kind;
  mat: MatKey;
  pos: [number, number, number];
  size: [number, number, number];
  rot: [number, number, number];
  lite?: boolean;
};

// Focal mass to the right of the headline, satellites at depth, a few pieces
// cut by the frame edges, and open negative space behind the text.
const SPECS: Spec[] = [
  { kind: "block", mat: "clear", pos: [4.4, 0.9, 0], size: [2.4, 2.4, 2.4], rot: [0.62, 0.74, 0.16], lite: true },
  { kind: "block", mat: "clear", pos: [7.0, -1.2, -2.6], size: [1.05, 4.4, 1.05], rot: [0.1, 0.52, -0.14], lite: true },
  { kind: "block", mat: "indigo", pos: [3.2, -3.2, -1.3], size: [3.2, 0.4, 2.1], rot: [0.34, -0.44, 0.1], lite: true },
  { kind: "block", mat: "clear", pos: [2.4, 3.0, 1.5], size: [0.72, 0.72, 0.72], rot: [0.8, 0.3, 0.42], lite: true },
  { kind: "frame", mat: "clear", pos: [6.8, 3.1, -4.6], size: [2.6, 2.6, 0.42], rot: [0.26, -0.52, 0.3] },
  { kind: "block", mat: "indigo", pos: [-7.4, 3.5, -6.2], size: [1.7, 1.7, 1.7], rot: [0.42, 0.88, 0.2], lite: true },
  { kind: "block", mat: "clear", pos: [-4.8, -3.5, -2.1], size: [1.0, 1.0, 1.4], rot: [0.6, 0.22, 0.5] },
  { kind: "cluster", mat: "clear", pos: [9.4, -3.3, -7.6], size: [1.4, 1.4, 1.4], rot: [0.1, 0.6, 0] },
  { kind: "block", mat: "indigo", pos: [-9.2, -1.1, -10], size: [0.55, 4.8, 0.55], rot: [0.05, 0.3, 0.2] },
  { kind: "block", mat: "clear", pos: [-3.1, 4.3, -15], size: [3.1, 3.1, 3.1], rot: [0.52, 0.42, 0.1] },
  { kind: "frame", mat: "indigo", pos: [2.3, -1.5, -13], size: [3.2, 3.2, 0.46], rot: [-0.2, 0.7, 0.15] },
  { kind: "block", mat: "clear", pos: [7.3, 4.5, -11.5], size: [2.6, 0.3, 2.6], rot: [0.5, 0.3, -0.2] },
  { kind: "block", mat: "clear", pos: [-1.4, -5.6, -7], size: [1.4, 1.4, 1.4], rot: [0.3, 0.8, 0.6], lite: true },
  { kind: "block", mat: "indigo", pos: [4.9, 2.4, 3.3], size: [0.46, 0.46, 0.46], rot: [0.2, 0.5, 0.9] },
  { kind: "block", mat: "clear", pos: [-6.2, -7.2, -9], size: [2.8, 0.34, 1.6], rot: [0.4, 0.6, -0.3] },
  { kind: "block", mat: "indigo", pos: [4.2, -7.4, -4], size: [0.9, 1.5, 0.9], rot: [0.7, 0.1, 0.3] },
];

// Camera path across the page (0 = top, 1 = bottom). Gentle, never a fly-through.
const CAM = [
  { p: [0, 0, 12], look: [0.6, 0, 0] },
  { p: [-1.2, -1.4, 10.8], look: [0.4, -1.2, -3] },
  { p: [1.1, -3.0, 9.6], look: [-0.4, -2.6, -6] },
  { p: [0.2, -4.6, 9.0], look: [0.2, -4.2, -8] },
] as const;

const BG = 0x000000;

/** Box with flat 45° chamfers on every edge: the facets that catch the light. */
function chamferedBox(w: number, h: number, d: number) {
  const c = Math.min(w, h, d) * 0.07;
  const x = w / 2 - c;
  const y = h / 2 - c;
  const s = new THREE.Shape();
  s.moveTo(-x + c, -y).lineTo(x - c, -y).lineTo(x, -y + c).lineTo(x, y - c).lineTo(x - c, y);
  s.lineTo(-x + c, y).lineTo(-x, y - c).lineTo(-x, -y + c).lineTo(-x + c, -y);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(d - 2 * c, 0.01),
    bevelEnabled: true,
    bevelThickness: c,
    bevelSize: c,
    bevelSegments: 1,
    curveSegments: 1,
  });
  g.center();
  const flat = g.toNonIndexed();
  g.dispose();
  flat.computeVertexNormals();
  return flat;
}

/** Square crystal frame with chamfered edges. */
function chamferedFrame(w: number, h: number, d: number) {
  const c = d * 0.22;
  const s = new THREE.Shape();
  s.moveTo(-w / 2, -h / 2).lineTo(w / 2, -h / 2).lineTo(w / 2, h / 2).lineTo(-w / 2, h / 2).lineTo(-w / 2, -h / 2);
  const iw = w * 0.3;
  const ih = h * 0.3;
  const hole = new THREE.Path();
  hole.moveTo(-iw, -ih).lineTo(-iw, ih).lineTo(iw, ih).lineTo(iw, -ih).lineTo(-iw, -ih);
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(d - 2 * c, 0.01),
    bevelEnabled: true,
    bevelThickness: c,
    bevelSize: c,
    bevelSegments: 1,
    curveSegments: 1,
  });
  g.center();
  const flat = g.toNonIndexed();
  g.dispose();
  flat.computeVertexNormals();
  return flat;
}

/** Soft vertical glow used for the distant light columns. */
// Light textures keep their falloff in RGB on black (not in alpha): they are drawn
// as opaque surfaces so that the glass, whose refraction pass only sees opaque
// objects, can bend them.
function hazeTexture() {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.45, "#595959");
  g.addColorStop(1, "#000");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture() {
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 256;
  const ctx = cv.getContext("2d")!;
  const gx = ctx.createLinearGradient(0, 0, 64, 0);
  gx.addColorStop(0, "rgba(255,255,255,0)");
  gx.addColorStop(0.5, "rgba(255,255,255,1)");
  gx.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gx;
  ctx.fillRect(0, 0, 64, 256);
  ctx.globalCompositeOperation = "destination-in";
  const gy = ctx.createLinearGradient(0, 0, 0, 256);
  gy.addColorStop(0, "rgba(0,0,0,0)");
  gy.addColorStop(0.3, "rgba(0,0,0,1)");
  gy.addColorStop(0.7, "rgba(0,0,0,1)");
  gy.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gy;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createVoid(container: HTMLElement, quality: Quality, reducedMotion: boolean) {
  const lite = quality === "lite";
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: lite ? "low-power" : "high-performance",
  });
  let dpr = Math.min(window.devicePixelRatio, lite ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(BG, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // The refraction buffer is the expensive part; render it smaller on light devices.
  const r = renderer as THREE.WebGLRenderer & { transmissionResolutionScale?: number };
  if ("transmissionResolutionScale" in r) r.transmissionResolutionScale = lite ? 0.5 : 1;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);

  // Studio environment of emissive light strips: violet and electric-blue softboxes
  // plus thin cold-white strips that draw the bright lines along the chamfers.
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
  // Mostly black, like a dark studio: faces stay deep and clear, and only thin,
  // very bright lines of light run along the facets and chamfers.
  // Coloured side banks (violet left, electric blue right), cold-white key lines.
  strip(0.7, 20, "#4b2bd6", 0.7, [-9, 0, -2], [0, Math.PI / 2, 0]);
  strip(0.7, 20, "#2a4fd8", 0.75, [9, 0, 2], [0, -Math.PI / 2, 0]);
  strip(0.12, 20, "#b49cff", 14, [-9, 0, 1.4], [0, Math.PI / 2, 0]);
  strip(0.12, 20, "#8fb4ff", 14, [9, 0, -1.4], [0, -Math.PI / 2, 0]);
  strip(24, 0.1, "#ffffff", 22, [0, 8, 1], [Math.PI / 2, 0, 0]);
  strip(24, 0.08, "#eef2ff", 16, [0, 8, -4], [Math.PI / 2, 0, 0]);
  strip(0.1, 20, "#ffffff", 18, [-3.5, 0, 9], [0, Math.PI, 0]);
  strip(0.08, 20, "#d6c9ff", 14, [3, 0, 9], [0, Math.PI, 0]);
  strip(0.12, 16, "#9d86ff", 10, [4, 0, -9], [0, 0, 0]);
  strip(0.12, 16, "#6fa6ff", 9, [-4, 0, -9], [0, 0, 0]);
  strip(18, 3, "#1c0f52", 1.2, [0, -8, 0], [-Math.PI / 2, 0, 0]);
  // Soft cold top light: a gentle gradient across upward faces.
  strip(10, 6, "#c8d2ff", 0.9, [0, 9, 0], [Math.PI / 2, 0, 0]);
  // A cage of thin strip lights at many angles, so every chamfer finds a line to catch.
  const tints = ["#ffffff", "#cbbcff", "#bcd2ff", "#8f6bff", "#5f8dff"];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.2;
    const el = Math.sin(i * 2.3) * 0.9;
    const r = 10;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.16, 9),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(tints[i % tints.length]).multiplyScalar(i % 5 < 2 ? 9 : 6),
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(Math.cos(a) * r * Math.cos(el), Math.sin(el) * r, Math.sin(a) * r * Math.cos(el));
    m.lookAt(0, 0, 0);
    m.rotateZ(i * 0.7);
    envScene.add(m);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0);
  scene.environment = envRT.texture;
  pmrem.dispose();
  envScene.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });

  // Distant light columns: barely visible directly, but refracted and split by the crystal.
  const glow = glowTexture();
  const columns: THREE.Mesh[] = [];
  const column = (x: number, y: number, z: number, w: number, h: number, hex: string, k: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: glow,
        color: new THREE.Color(hex).multiplyScalar(k),
        depthWrite: false,
        toneMapped: false,
      }),
    );
    m.position.set(x, y, z);
    scene.add(m);
    columns.push(m);
  };
  // Placed so that, seen from the camera, they pass behind the crystals (screen x
  // ≈ world x · 12 / (12 - z)) and not behind the headline.
  column(15.5, 1, -30, 1.4, 36, "#5b3dff", 0.32);
  column(19.5, -2, -34, 0.8, 40, "#2f6bff", 0.34);
  column(23, -6, -28, 0.6, 30, "#9b7bff", 0.24);
  column(12, -14, -30, 1.0, 34, "#3f5bff", 0.22);
  // A very faint indigo haze far behind the focal group: depth, and something for the glass to bend.
  const haze = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 46),
    new THREE.MeshBasicMaterial({
      map: hazeTexture(),
      color: new THREE.Color("#2b1a8f").multiplyScalar(0.5),
      depthWrite: false,
      toneMapped: false,
    }),
  );
  haze.position.set(17, 0, -40);
  scene.add(haze);
  columns.push(haze);

  const crystal = (attenuation: string, distance: number) =>
    new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0,
      roughness: 0.02,
      transmission: 1,
      thickness: 1.6,
      ior: 1.6,
      dispersion: lite ? 0 : 3.5,
      attenuationColor: new THREE.Color(attenuation),
      attenuationDistance: distance,
      specularIntensity: 1,
      specularColor: new THREE.Color("#ffffff"),
      clearcoat: 1,
      clearcoatRoughness: 0.01,
      envMapIntensity: 1.2,
      // Double-sided: the back faces are rendered into the refraction buffer, so
      // the front faces show them as internal reflections, like real cut crystal.
      side: THREE.DoubleSide,
    });

  const mats: Record<MatKey, THREE.MeshPhysicalMaterial> = {
    clear: crystal("#e4e6ff", 9),
    indigo: crystal("#7d6bff", 3.2),
  };

  const geometries: THREE.BufferGeometry[] = [];
  const keep = (g: THREE.BufferGeometry) => (geometries.push(g), g);

  type Item = { obj: THREE.Object3D; base: THREE.Vector3; rot: THREE.Euler; ph: number; sp: number; amp: number; spin: THREE.Vector3 };
  const items: Item[] = [];
  const rand = mulberry32(11);
  const specs = lite ? SPECS.filter((s) => s.lite) : SPECS;
  const narrow = container.clientWidth / Math.max(container.clientHeight, 1) < 0.8;

  for (const s of specs) {
    let obj: THREE.Object3D;
    const [w, h, d] = s.size;
    if (s.kind === "frame") obj = new THREE.Mesh(keep(chamferedFrame(w, h, d)), mats[s.mat]);
    else if (s.kind === "cluster") {
      const g = new THREE.Group();
      [
        [1, 1, 1, 0, 0, 0],
        [0.55, 1.5, 0.55, 0.9, 0.9, 0.3],
        [0.7, 0.24, 1.2, -0.4, 1.0, -0.2],
      ].forEach(([sx, sy, sz, ox, oy, oz], i) => {
        const m = new THREE.Mesh(keep(chamferedBox(w * sx, h * sy, d * sz)), i === 1 ? mats.indigo : mats[s.mat]);
        m.position.set(ox, oy, oz);
        m.rotation.y = i * 0.4;
        g.add(m);
      });
      obj = g;
    } else obj = new THREE.Mesh(keep(chamferedBox(w, h, d)), mats[s.mat]);

    const base = new THREE.Vector3(...s.pos);
    // On portrait screens, pull the outer pieces in and push them back so the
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
      sp: 0.06 + rand() * 0.05,
      amp: 0.08 + rand() * 0.14,
      spin: new THREE.Vector3((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.025),
    });
  }

  // A soft cold key light; all colour comes from the environment.
  const white = new THREE.DirectionalLight("#e8eeff", 0.6);
  white.position.set(2, 7, 6);
  scene.add(white);

  const camera = new THREE.PerspectiveCamera(narrow ? 46 : 35, 1, 0.1, 120);
  const camPath = new THREE.CatmullRomCurve3(CAM.map((c) => new THREE.Vector3(...c.p)));
  const lookPath = new THREE.CatmullRomCurve3(CAM.map((c) => new THREE.Vector3(...c.look)));
  camera.position.copy(camPath.getPoint(0));
  camera.lookAt(lookPath.getPoint(0));

  let needsRender = true;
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

    // The studio slowly turns with the page, so different facets catch the light.
    scene.environmentRotation.set(0, scroll * 0.8 + Math.sin(t * 0.025) * 0.12, 0);

    renderer.render(scene, camera);
    needsRender = false;

    // Adaptive quality: drop to 1x resolution if frames run long.
    if (!reducedMotion) {
      slow = dt > (lite ? 0.045 : 0.028) ? slow + 1 : Math.max(0, slow - 0.5);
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
      columns.forEach((c) => {
        c.geometry.dispose();
        (c.material as THREE.Material).dispose();
      });
      glow.dispose();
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
