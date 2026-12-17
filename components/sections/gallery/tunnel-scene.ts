/**
 * The gallery's 3D photo tunnel, ported from Originkit's GalleryTunnel (hero-03) as used on the approved canvas.
 * three.js is imported only when the tunnel starts, so it never weighs on the first page load.
 * Rendering stops while the section is off screen, and with motion off it stops once the photos have faded in.
 */

export type TunnelOptions = {
  images: readonly string[];
  background: string;
  lineColor: string;
  /** 0–100 */
  lineOpacity: number;
  grid: number;
  /** Cruise speed: 0 keeps the camera still. */
  speed: number;
  /** Speed while the pointer is held down: 0 turns the boost off. */
  boost: number;
  /** Lower-cost rendering for low-end devices: no antialiasing, pixel ratio 1. */
  lite: boolean;
};

/** Responsive tunnel size and fade, as in Originkit's useTunnelConfig. */
export function tunnelConfig(width: number): {
  tunnelSize: number;
  fade: number;
} {
  if (width < 768) return { tunnelSize: 5, fade: 88 };
  if (width < 1280) return { tunnelSize: 6, fade: 96 };
  return { tunnelSize: 10, fade: 100 };
}

/**
 * Neighbours on the same wall for each slot (no diagonals), so two photos never touch.
 * Slot order per segment: floor col i → 2i, ceiling col i → 2i+1, left row i → 2·cols+2i, right row i → 2·cols+2i+1.
 */
export function slotAdjacency(cols: number, rows: number): number[][] {
  const adj: number[][] = Array.from({ length: 2 * cols + 2 * rows }, () => []);
  const link = (base: number, count: number) => {
    for (let i = 0; i < count; i++) {
      for (const side of [0, 1]) {
        const me = base + 2 * i + side;
        if (i > 0) adj[me].push(base + 2 * (i - 1) + side);
        if (i < count - 1) adj[me].push(base + 2 * (i + 1) + side);
      }
    }
  };
  link(0, cols);
  link(2 * cols, rows);
  return adj;
}

const BASE_TUNNEL_WIDTH = 2;
const BASE_TUNNEL_HEIGHT = 1.8;
const SEGMENT_DEPTH = 1;
const NUM_SEGMENTS = 15;
const LINE_RADIUS = 0.003;
const SCROLL_TO_Z = 0.05;
const CAMERA_CHASE = 0.1;
const FADE_IN = 1;
const FOG_FAR = NUM_SEGMENTS * SEGMENT_DEPTH * 0.95;

type Vec3 = [number, number, number];

/** Builds the tunnel in `canvas` (sized by `frame`) and returns a function that stops it and frees GPU memory. */
export async function startTunnel(
  frame: HTMLElement,
  canvas: HTMLCanvasElement,
  opts: TunnelOptions,
): Promise<() => void> {
  const THREE = await import("three");

  const { tunnelSize, fade } = tunnelConfig(window.innerWidth);
  const sizeScale = Math.max(1, tunnelSize) / 10;
  const tunnelWidth = BASE_TUNNEL_WIDTH * sizeScale;
  const tunnelHeight = BASE_TUNNEL_HEIGHT * sizeScale;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !opts.lite,
    alpha: false,
    powerPreference: opts.lite ? "low-power" : "high-performance",
  });
  renderer.setPixelRatio(opts.lite ? 1 : Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(opts.background);
  const fadeT = Math.min(100, Math.max(0, fade)) / 100;
  const fogFar = Math.max(2.5, FOG_FAR * (1.2 - 0.65 * Math.min(sizeScale, 1.25)));
  const fogNear = Math.min(fogFar * (1 - fadeT), fogFar - 0.01);
  scene.fog = new THREE.Fog(new THREE.Color(opts.background), fogNear, fogFar);

  const camera = new THREE.PerspectiveCamera(45, 1, 1, 1000);

  const lineMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(opts.lineColor),
    transparent: true,
    opacity: Math.min(100, Math.max(0, opts.lineOpacity)) / 100,
  });

  const loader = new THREE.TextureLoader();
  const fading: InstanceType<typeof THREE.MeshBasicMaterial>[] = [];

  let imageIndex = 0;
  let populateIndex = 0;
  let scrollPos = 0;
  let raf = 0;
  let last = 0;
  let pressed = false;
  let alive = true;
  let onScreen = true;

  const hw = tunnelWidth / 2;
  const hh = tunnelHeight / 2;
  const cols = Math.max(1, Math.round(opts.grid));
  const rows = cols;
  const colW = tunnelWidth / cols;
  const rowH = tunnelHeight / rows;

  const geoFloor = new THREE.PlaneGeometry(colW, SEGMENT_DEPTH);
  const geoWall = new THREE.PlaneGeometry(SEGMENT_DEPTH, rowH);
  const lineGeo = (to: Vec3) =>
    new THREE.TubeGeometry(
      new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(...to)),
      1,
      LINE_RADIUS,
      8,
    );
  const geoTubeZ = lineGeo([0, 0, -SEGMENT_DEPTH]);
  const geoTubeX = lineGeo([tunnelWidth, 0, 0]);
  const geoTubeY = lineGeo([0, tunnelHeight, 0]);

  const imageMats = opts.images.map((url) => {
    const mat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    loader.load(
      url,
      (tex) => {
        if (!alive) {
          tex.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        tex.colorSpace = THREE.SRGBColorSpace;
        mat.map = tex;
        mat.needsUpdate = true;
        fading.push(mat);
        kick();
      },
      undefined,
      () => {
        // A missing photo costs a blank slab, not a broken tunnel.
      },
    );
    return mat;
  });
  const placeholderMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });

  const tube = (geo: InstanceType<typeof THREE.TubeGeometry>, x: number, y: number) => {
    const m = new THREE.Mesh(geo, lineMaterial);
    m.position.set(x, y, 0);
    return m;
  };

  // Photo slots per segment: floor and ceiling columns, then left and right wall rows.
  const slots: {
    geo: InstanceType<typeof THREE.PlaneGeometry>;
    pos: Vec3;
    rot: Vec3;
  }[] = [];
  const zMid = -SEGMENT_DEPTH / 2;
  for (let i = 0; i < cols; i++) {
    const x = -hw + i * colW + colW / 2;
    slots.push({
      geo: geoFloor,
      pos: [x, -hh, zMid],
      rot: [-Math.PI / 2, 0, 0],
    });
    slots.push({ geo: geoFloor, pos: [x, hh, zMid], rot: [Math.PI / 2, 0, 0] });
  }
  for (let i = 0; i < rows; i++) {
    const y = -hh + i * rowH + rowH / 2;
    slots.push({ geo: geoWall, pos: [-hw, y, zMid], rot: [0, Math.PI / 2, 0] });
    slots.push({ geo: geoWall, pos: [hw, y, zMid], rot: [0, -Math.PI / 2, 0] });
  }
  const adjacency = slotAdjacency(cols, rows);

  type Group = InstanceType<typeof THREE.Group>;
  type Mesh = InstanceType<typeof THREE.Mesh>;
  const slabsOf = new Map<Group, Mesh[]>();

  // Every other segment carries photos, placed at random with no two side by side.
  function populate(group: Group) {
    const takesSlabs = populateIndex % 2 === 0;
    populateIndex++;
    const slabs = slabsOf.get(group) ?? [];
    for (const slab of slabs) slab.visible = false;
    if (!takesSlabs || imageMats.length === 0) return;
    const occupied = new Set<number>();
    for (const idx of shuffled(slabs.length)) {
      if (adjacency[idx].some((n) => occupied.has(n))) continue;
      occupied.add(idx);
      slabs[idx].visible = true;
      slabs[idx].material = imageMats[(3 * imageIndex) % imageMats.length];
      imageIndex++;
    }
  }

  function createSegment(z: number): Group {
    const group = new THREE.Group();
    group.position.z = z;
    for (let i = 0; i <= cols; i++) {
      const x = -hw + i * colW;
      group.add(tube(geoTubeZ, x, -hh), tube(geoTubeZ, x, hh));
    }
    for (let i = 1; i < rows; i++) {
      const y = -hh + i * rowH;
      group.add(tube(geoTubeZ, -hw, y), tube(geoTubeZ, hw, y));
    }
    group.add(
      tube(geoTubeX, -hw, -hh),
      tube(geoTubeX, -hw, hh),
      tube(geoTubeY, -hw, -hh),
      tube(geoTubeY, hw, -hh),
    );
    slabsOf.set(
      group,
      slots.map((slot) => {
        const m = new THREE.Mesh(slot.geo, placeholderMat);
        m.position.set(...slot.pos);
        m.rotation.set(...slot.rot);
        m.visible = false;
        group.add(m);
        return m;
      }),
    );
    populate(group);
    return group;
  }

  const segments: Group[] = [];
  for (let i = 0; i < NUM_SEGMENTS; i++) {
    const g = createSegment(-i * SEGMENT_DEPTH);
    scene.add(g);
    segments.push(g);
  }

  const speed = Math.max(0, opts.speed) / 100;
  const boost = Math.max(0, opts.boost) / 10;

  const animate = (now: number) => {
    raf = 0;
    if (!alive || !onScreen) return;
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;

    scrollPos += pressed && boost > 0 ? boost : speed;
    const want = -SCROLL_TO_Z * scrollPos;
    camera.position.z += CAMERA_CHASE * (want - camera.position.z);

    // Segments behind the camera jump to the far end (and the other way when reversing).
    const span = NUM_SEGMENTS * SEGMENT_DEPTH;
    const z = camera.position.z;
    for (const seg of segments) {
      if (seg.position.z > z + SEGMENT_DEPTH) {
        seg.position.z = Math.min(...segments.map((s) => s.position.z)) - SEGMENT_DEPTH;
        populate(seg);
      } else if (seg.position.z < z - span - SEGMENT_DEPTH) {
        seg.position.z = Math.max(...segments.map((s) => s.position.z)) + SEGMENT_DEPTH;
        populate(seg);
      }
    }

    for (let i = fading.length - 1; i >= 0; i--) {
      const m = fading[i];
      m.opacity = Math.min(1, m.opacity + dt / FADE_IN);
      if (m.opacity >= 1) fading.splice(i, 1);
    }

    renderer.render(scene, camera);
    // A still tunnel (motion off) draws its last frame and then sleeps until something changes.
    const moving = speed > 0 || (pressed && boost > 0) || fading.length > 0 || Math.abs(want - z) > 1e-3;
    if (moving) raf = requestAnimationFrame(animate);
    else last = 0;
  };

  function kick() {
    if (!alive || !onScreen || raf) return;
    raf = requestAnimationFrame(animate);
  }

  const resize = () => {
    const w = Math.max(1, frame.clientWidth);
    const h = Math.max(1, frame.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    kick();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(frame);
  resize();

  const io = new IntersectionObserver((entries) => {
    onScreen = entries.some((e) => e.isIntersecting);
    if (onScreen) kick();
    else {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }
  });
  io.observe(frame);

  // Hold the pointer down on the tunnel to speed up, as in hero-03.
  const onDown = () => {
    pressed = true;
    kick();
  };
  const onUp = () => {
    pressed = false;
  };
  frame.addEventListener("pointerdown", onDown);
  frame.addEventListener("pointerleave", onUp);
  window.addEventListener("pointerup", onUp);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    frame.removeEventListener("pointerdown", onDown);
    frame.removeEventListener("pointerleave", onUp);
    window.removeEventListener("pointerup", onUp);
    for (const g of [geoFloor, geoWall, geoTubeZ, geoTubeX, geoTubeY]) g.dispose();
    placeholderMat.dispose();
    for (const m of imageMats) {
      m.map?.dispose();
      m.dispose();
    }
    lineMaterial.dispose();
    renderer.dispose();
  };
}

function shuffled(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
