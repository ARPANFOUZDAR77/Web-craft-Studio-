import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

type PresetId =
  | 'geodesic-core'
  | 'glass-layers'
  | 'hardware-dial'
  | 'pavilion-model'
  | 'festival-wave'
  | 'vinyl-stage'
  | 'orbital-astrolabe'
  | 'grid-matrix'
  | 'globe-routes'
  | 'code-constellation'
  | 'kinetic-sculpture'
  | 'zen-ripples'
  | 'confetti-sculpt'
  | 'royal-diyas';

interface SceneController {
  group: THREE.Group;
  update: (elapsed: number, delta: number, ptrX: number, ptrY: number) => void;
  setCamera: (camera: THREE.PerspectiveCamera) => void;
  dispose?: () => void;
}

interface MountedInstance {
  destroy: () => void;
}

// Pre-allocated math helpers at module scope to avoid GC pressure in render loops
const _dummy = new THREE.Object3D();
const _v3 = new THREE.Vector3();
const _cA = new THREE.Color();
const _cB = new THREE.Color();

const SOFTWARE_GL = (() => {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
})();

function readCssColor(el: Element, prop: string, fallback: string): THREE.Color {
  try {
    const raw = getComputedStyle(el).getPropertyValue(prop).trim() ||
      getComputedStyle(document.documentElement).getPropertyValue(prop).trim();
    if (raw) {
      return new THREE.Color(raw);
    }
  } catch {
    // Fallback below
  }
  return new THREE.Color(fallback);
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    g.addColorStop(0, 'rgba(0,0,0,0.42)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeVinylGrooveTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c0c0e';
    ctx.fillRect(0, 0, 512, 512);
    const cx = 256;
    const cy = 256;
    for (let r = 82; r < 250; r += 2.6) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      const tone = 16 + Math.round(Math.sin(r * 0.45) * 9 + Math.cos(r * 1.1) * 5);
      ctx.strokeStyle = `rgb(${tone},${tone},${tone + 2})`;
      ctx.lineWidth = r % 26 < 2.6 ? 1.5 : 0.8;
      ctx.stroke();
    }
    // Subtle sheen wedge
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, 'rgba(255,255,255,0.09)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(255,255,255,0.08)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGridFloorTexture(strokeHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    ctx.strokeStyle = strokeHex;
    ctx.lineWidth = 1;
    const step = 64;
    for (let i = 0; i <= 512; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildGeodesicCore(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  const group = new THREE.Group();
  group.position.set(1.35, 0.05, 0);

  // Inner faceted metallic core
  const coreGeo = new THREE.IcosahedronGeometry(1.05, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#13161b'),
    metalness: 0.9,
    roughness: 0.22,
    flatShading: true,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Glowing inner wireframe shell
  const edgeGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.16, 1));
  const edgeMat = new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.85 });
  const wire = new THREE.LineSegments(edgeGeo, edgeMat);
  group.add(wire);

  // Outer gyroscopic rings (multi-part metallic hierarchy)
  const ringMatA = new THREE.MeshStandardMaterial({ color: primary, metalness: 0.85, roughness: 0.2 });
  const ringMatB = new THREE.MeshStandardMaterial({ color: secondary, metalness: 0.78, roughness: 0.32 });

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.028, 16, 96), ringMatA);
  ring1.rotation.x = Math.PI * 0.38;
  group.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.018, 12, 110), ringMatB);
  ring2.rotation.y = Math.PI * 0.28;
  ring2.rotation.x = -Math.PI * 0.2;
  group.add(ring2);

  // Equatorial tick segments as InstancedMesh
  const tickCount = 36;
  const tickGeo = new THREE.BoxGeometry(0.03, 0.14, 0.03);
  const tickMat = new THREE.MeshStandardMaterial({ color: primary, metalness: 0.7, roughness: 0.35 });
  const ticks = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    _dummy.position.set(Math.cos(a) * 1.96, 0, Math.sin(a) * 1.96);
    _dummy.rotation.set(0, -a, Math.PI * 0.5);
    const s = i % 3 === 0 ? 1.45 : 0.72;
    _dummy.scale.set(1, s, 1);
    _dummy.updateMatrix();
    ticks.setMatrixAt(i, _dummy.matrix);
  }
  ticks.instanceMatrix.needsUpdate = true;
  ticks.computeBoundingSphere();
  ring1.add(ticks);

  // Ambient orbiting data nodes (InstancedMesh)
  const nodeCount = 48;
  const nodeGeo = new THREE.SphereGeometry(0.045, 10, 10);
  const nodeMat = new THREE.MeshStandardMaterial({ color: primary, emissive: primary, emissiveIntensity: 0.85, roughness: 0.2 });
  const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
  const orbits: Array<{ r: number; speed: number; phase: number; tilt: number; y: number }> = [];
  for (let i = 0; i < nodeCount; i++) {
    orbits.push({
      r: 1.55 + (i % 7) * 0.22,
      speed: 0.18 + (i % 5) * 0.07,
      phase: (i / nodeCount) * Math.PI * 2,
      tilt: ((i % 6) - 2.5) * 0.28,
      y: ((i % 9) - 4) * 0.24,
    });
  }
  nodes.frustumCulled = false;
  group.add(nodes);

  // Lighting
  const hemi = new THREE.HemisphereLight('#d6e6ff', '#09090b', 0.9);
  scene.add(hemi);
  const key = new THREE.DirectionalLight('#fff2dc', 2.4);
  key.position.set(5, 6, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(primary, 1.8);
  rim.position.set(-5, -3, -4);
  scene.add(rim);

  scene.add(group);
  scene.fog = new THREE.FogExp2('#09090b', 0.07);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 38;
      camera.position.set(0, 0.35, 6.2);
      camera.lookAt(0.25, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      core.rotation.y += delta * 0.26;
      core.rotation.x += delta * 0.12;
      wire.rotation.y -= delta * 0.19;
      wire.rotation.z += delta * 0.1;
      ring1.rotation.z += delta * 0.22;
      ring2.rotation.y += delta * 0.16;
      ring2.rotation.x = -Math.PI * 0.2 + Math.sin(elapsed * 0.45) * 0.15;

      for (let i = 0; i < nodeCount; i++) {
        const o = orbits[i];
        const a = o.phase + elapsed * o.speed;
        _dummy.position.set(Math.cos(a) * o.r, Math.sin(a * 0.9 + o.tilt) * 0.65 + o.y * 0.25, Math.sin(a) * o.r);
        const pulse = 0.75 + 0.35 * Math.sin(elapsed * 1.8 + o.phase);
        _dummy.scale.setScalar(pulse);
        _dummy.rotation.set(0, 0, 0);
        _dummy.updateMatrix();
        nodes.setMatrixAt(i, _dummy.matrix);
      }
      nodes.instanceMatrix.needsUpdate = true;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.32, 3.2, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.18, 3.2, delta);
    },
  };
}

function buildGlassLayers(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  const group = new THREE.Group();
  group.position.set(0, -0.08, 0);

  // Sculpted isometric floating workspace cards stack (multi-part group)
  const slateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#ffffff'),
    roughness: 0.18,
    metalness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: secondary,
    roughness: 0.14,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    clearcoat: 1.0,
    depthWrite: false,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: secondary,
    metalness: 0.45,
    roughness: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: primary,
    metalness: 0.6,
    roughness: 0.35,
  });

  // Base plate
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 2.2), darkMat);
  basePlate.position.y = -0.65;
  group.add(basePlate);

  // 4 floating UI bars / structural blocks on base plate
  const barGroup = new THREE.Group();
  const barGeos = [
    [1.1, 0.16, 0.34, -0.85, -0.5, -0.55],
    [1.4, 0.14, 0.24, 0.65, -0.51, -0.55],
    [2.65, 0.11, 0.56, 0, -0.52, 0.1],
    [1.65, 0.11, 0.42, -0.5, -0.52, 0.72],
  ];
  barGeos.forEach(([w, h, d, x, y, z], idx) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), idx === 0 ? accentMat : slateMat);
    m.position.set(x, y, z);
    barGroup.add(m);
  });
  group.add(barGroup);

  // Floating translucent plane layer 1
  const layer1 = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.06, 1.75), glassMat);
  layer1.position.set(0.1, 0.12, 0.04);
  layer1.renderOrder = 2;
  group.add(layer1);

  const edge1 = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.65, 0.06, 1.75)),
    new THREE.LineBasicMaterial({ color: secondary, transparent: true, opacity: 0.75 })
  );
  layer1.add(edge1);

  // Floating accent prism cards on layer 2
  const layer2 = new THREE.Group();
  layer2.position.set(-0.22, 0.72, -0.1);
  const cardA = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.78), slateMat);
  cardA.position.set(-0.48, 0, 0.12);
  const cardB = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.78), accentMat);
  cardB.position.set(0.68, 0.08, -0.16);
  const pillStrip = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 16), darkMat);
  pillStrip.rotation.z = Math.PI / 2;
  pillStrip.position.set(-0.48, 0.08, 0.25);
  layer2.add(cardA, cardB, pillStrip);
  group.add(layer2);

  // Vertical guide pillars connecting layers
  const pillarGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.48, 10);
  const pillarMat = new THREE.MeshStandardMaterial({ color: secondary, metalness: 0.8, roughness: 0.25 });
  const corners = [
    [-1.22, 0.06, -0.78],
    [1.22, 0.06, -0.78],
    [1.22, 0.06, 0.78],
  ];
  corners.forEach(([x, y, z]) => {
    const p = new THREE.Mesh(pillarGeo, pillarMat);
    p.position.set(x, y, z);
    group.add(p);
  });

  // Soft contact shadow underneath
  const shadowTex = makeContactShadowTexture();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 3.3),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.35, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.92;
  group.add(shadow);

  // Studio lights
  scene.add(new THREE.HemisphereLight('#eef4ff', '#cbd5e1', 1.25));
  const key = new THREE.DirectionalLight('#fff6ea', 2.0);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(secondary, 1.3);
  rim.position.set(-4, 2, -4);
  scene.add(rim);

  group.rotation.set(0.46, -0.58, 0);
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 36;
      camera.position.set(0, 1.25, 5.1);
      camera.lookAt(0, -0.05, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      layer1.position.y = 0.12 + Math.sin(elapsed * 1.15) * 0.07;
      layer2.position.y = 0.72 + Math.sin(elapsed * 1.15 + 0.85) * 0.1;
      barGroup.position.y = Math.sin(elapsed * 1.15 - 0.5) * 0.03;

      const targetY = -0.58 + ptrX * 0.42 + Math.sin(elapsed * 0.35) * 0.14;
      const targetX = 0.46 + ptrY * 0.22;
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 3.0, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 3.0, delta);
    },
    dispose: () => {
      shadowTex.dispose();
    },
  };
}

function buildHardwareDial(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Multi-part sculpted CNC anodized aluminum rotary dial (Monolith Dial One!)
  const group = new THREE.Group();
  group.position.set(0, -0.18, 0);

  const brushedMetal = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#272b33'),
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.35,
  });
  const satinSilver = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cfd6df'),
    metalness: 0.88,
    roughness: 0.26,
  });
  const baseRingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#13161c'),
    metalness: 0.4,
    roughness: 0.65,
  });
  const accentGlowMat = new THREE.MeshStandardMaterial({
    color: secondary,
    emissive: secondary,
    emissiveIntensity: 0.75,
    metalness: 0.35,
    roughness: 0.2,
  });

  // Heavy weighted rubber/anodized base plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.62, 0.22, 64), baseRingMat);
  plinth.position.y = 0;
  group.add(plinth);

  // Accent luminous status collar
  const glowCollar = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.032, 16, 96), accentGlowMat);
  glowCollar.rotation.x = Math.PI / 2;
  glowCollar.position.y = 0.13;
  group.add(glowCollar);

  // Chamfered main rotary drum using LatheGeometry
  const profile = [
    new THREE.Vector2(0, 0.14),
    new THREE.Vector2(1.32, 0.14),
    new THREE.Vector2(1.38, 0.22),
    new THREE.Vector2(1.38, 0.96),
    new THREE.Vector2(1.24, 1.08),
    new THREE.Vector2(0, 1.08),
  ];
  const dialDrum = new THREE.Group();
  const drumMesh = new THREE.Mesh(new THREE.LatheGeometry(profile, 72), brushedMetal);
  dialDrum.add(drumMesh);

  // Top satin inset dish
  const topInset = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.035, 64), satinSilver);
  topInset.position.y = 1.075;
  dialDrum.add(topInset);

  // Precision machined knurling ridges around perimeter (InstancedMesh)
  const knurlCount = 72;
  const knurlGeo = new THREE.BoxGeometry(0.038, 0.68, 0.045);
  const knurls = new THREE.InstancedMesh(knurlGeo, brushedMetal, knurlCount);
  for (let i = 0; i < knurlCount; i++) {
    const a = (i / knurlCount) * Math.PI * 2;
    _dummy.position.set(Math.cos(a) * 1.385, 0.59, Math.sin(a) * 1.385);
    _dummy.rotation.set(0, -a, 0);
    _dummy.scale.set(1, 1, 1);
    _dummy.updateMatrix();
    knurls.setMatrixAt(i, _dummy.matrix);
  }
  knurls.instanceMatrix.needsUpdate = true;
  knurls.computeBoundingSphere();
  dialDrum.add(knurls);

  // Tactile indicator notch on top cap
  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.42), accentGlowMat);
  notch.position.set(0, 1.1, -0.58);
  dialDrum.add(notch);

  // Subtle concentric grip groove ring
  const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.015, 10, 64), new THREE.MeshStandardMaterial({ color: primary, metalness: 0.7, roughness: 0.4 }));
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = 1.095;
  dialDrum.add(topRing);

  group.add(dialDrum);

  // Grounded radial contact shadow
  const shadowTex = makeContactShadowTexture();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.4, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.115;
  group.add(shadow);

  // Studio 3-point lighting
  scene.add(new THREE.HemisphereLight('#f8fafc', '#94a3b8', 1.1));
  const key = new THREE.DirectionalLight('#fff5e4', 2.4);
  key.position.set(4, 6.5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#a5d8ff', 1.4);
  rim.position.set(-4.5, 3, -3.5);
  scene.add(rim);

  group.rotation.x = 0.24;
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 34;
      camera.position.set(0, 2.35, 4.85);
      camera.lookAt(0, 0.3, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      dialDrum.rotation.y += delta * 0.32 + ptrX * delta * 0.85;
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.2 + ptrY * 0.22, 3.0, delta);
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.35 + Math.sin(elapsed * 0.3) * 0.1, 2.8, delta);
    },
    dispose: () => {
      shadowTex.dispose();
    },
  };
}

function buildPavilionModel(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Architectural courtyard pavilion scale model (multi-part maquette)
  const group = new THREE.Group();
  group.position.set(0, -0.35, 0);

  const stoneMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e8e4da'), roughness: 0.82, metalness: 0.04 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#b9b8b1'), roughness: 0.72, metalness: 0.08 });
  const timberMat = new THREE.MeshStandardMaterial({ color: secondary, roughness: 0.65, metalness: 0.06 });
  const darkFrameMat = new THREE.MeshStandardMaterial({ color: primary, roughness: 0.45, metalness: 0.62 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d2e4ea'),
    roughness: 0.1,
    metalness: 0.1,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });

  // Subtle architectural base grid plane
  const gridTex = makeGridFloorTexture('rgba(25,27,25,0.12)');
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 7.2),
    new THREE.MeshBasicMaterial({ map: gridTex, transparent: true, depthWrite: false })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  group.add(floor);

  // Travertine plinth platform
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.16, 2.8), stoneMat);
  plinth.position.y = 0.08;
  group.add(plinth);

  // Reflecting pool inset on courtyard side
  const pool = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.03, 1.35),
    new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#5a7d87'), roughness: 0.06, metalness: 0.35, clearcoat: 1.0 })
  );
  pool.position.set(0.95, 0.165, 0.42);
  group.add(pool);

  // Main rear core volume
  const mainWall = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.92, 1.65), concreteMat);
  mainWall.position.set(-0.62, 0.62, -0.32);
  group.add(mainWall);

  // Glass atrium corner box
  const glassCore = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.86, 1.25), glassMat);
  glassCore.position.set(0.88, 0.59, -0.45);
  glassCore.renderOrder = 2;
  group.add(glassCore);

  // Timber screen louvers
  for (let i = 0; i < 6; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.88, 0.12), timberMat);
    slat.position.set(-1.3 + i * 0.24, 0.6, 0.58);
    group.add(slat);
  }

  // Steel courtyard columns
  const colPositions = [
    [1.48, 0.6, 0.98],
    [1.48, 0.6, -1.02],
    [0.2, 0.6, 0.98],
  ];
  colPositions.forEach(([x, y, z]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.88, 12), darkFrameMat);
    col.position.set(x, y, z);
    group.add(col);
  });

  // Dramatic cantilevered upper concrete roof slab
  const roof = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.14, 2.75), stoneMat);
  roof.position.set(0.08, 1.11, 0.0);
  group.add(roof);

  // Subtle dark coping trim around roof
  const roofEdge = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(4.16, 0.15, 2.76)),
    new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.45 })
  );
  roof.add(roofEdge);

  // Upper mezzanine skylight lantern
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.34, 0.95), darkFrameMat);
  lantern.position.set(-0.68, 1.35, -0.35);
  group.add(lantern);

  // Lighting
  scene.add(new THREE.HemisphereLight('#f5f7f9', '#b8b0a1', 1.2));
  const sun = new THREE.DirectionalLight('#fff1d6', 2.25);
  sun.position.set(5, 8, 4.5);
  scene.add(sun);
  const fill = new THREE.DirectionalLight('#cbd5e1', 0.85);
  fill.position.set(-5, 3, -3);
  scene.add(fill);

  group.rotation.y = -0.52;
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 34;
      camera.position.set(0.15, 2.35, 6.2);
      camera.lookAt(0, 0.35, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      const targetY = -0.52 + elapsed * 0.12 + ptrX * 0.55;
      const targetX = THREE.MathUtils.clamp(ptrY * 0.16, -0.18, 0.22);
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 2.5, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 2.5, delta);
    },
    dispose: () => {
      gridTex.dispose();
    },
  };
}

function buildFestivalWave(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Undulating stage terrain wave + rising golden sparks
  const group = new THREE.Group();

  const segX = 48;
  const segZ = 28;
  const planeGeo = new THREE.PlaneGeometry(18, 11, segX, segZ);
  planeGeo.rotateX(-Math.PI * 0.45);
  const basePos = Float32Array.from(planeGeo.attributes.position.array);

  const wireMat = new THREE.MeshBasicMaterial({
    color: secondary,
    wireframe: true,
    transparent: true,
    opacity: 0.36,
  });
  const wave = new THREE.Mesh(planeGeo, wireMat);
  wave.position.set(0, -1.65, -2.5);
  group.add(wave);

  // Secondary warm crest wave ribbon
  const ribbonGeo = new THREE.TorusKnotGeometry(1.7, 0.08, 120, 12, 2, 3);
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: primary,
    emissive: primary,
    emissiveIntensity: 0.35,
    metalness: 0.72,
    roughness: 0.24,
  });
  const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbon.position.set(0, 0.45, -3.5);
  ribbon.scale.set(1.25, 0.9, 0.65);
  group.add(ribbon);

  // Rising festival sparks (InstancedMesh)
  const sparkCount = 64;
  const sparkGeo = new THREE.OctahedronGeometry(0.055, 0);
  const sparkMat = new THREE.MeshStandardMaterial({
    color: primary,
    emissive: primary,
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });
  const sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
  const sparkData = Array.from({ length: sparkCount }, (_, i) => ({
    x: ((i * 19.3) % 14) - 7,
    yBase: ((i * 7.1) % 6) - 2.6,
    z: ((i * 13.7) % 6) - 5.2,
    speed: 0.4 + (i % 6) * 0.14,
    phase: i * 0.7,
  }));
  sparks.frustumCulled = false;
  group.add(sparks);

  scene.add(new THREE.HemisphereLight('#c8e8ff', '#0f172a', 0.9));
  const key = new THREE.DirectionalLight('#ffd599', 2.0);
  key.position.set(4, 6, 5);
  scene.add(key);

  scene.fog = new THREE.FogExp2('#0f172a', 0.065);
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 44;
      camera.position.set(0, 0.6, 5.4);
      camera.lookAt(0, -0.35, -2.5);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      const pos = planeGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const bx = basePos[i * 3];
        const by = basePos[i * 3 + 1];
        const bz = basePos[i * 3 + 2];
        const waveY =
          Math.sin(bx * 0.55 + elapsed * 1.15) * 0.42 +
          Math.cos(bz * 0.65 + elapsed * 0.85) * 0.36;
        pos.setY(i, by + waveY);
      }
      pos.needsUpdate = true;

      ribbon.rotation.z += delta * 0.18;
      ribbon.rotation.y = Math.sin(elapsed * 0.4) * 0.35 + ptrX * 0.35;
      ribbon.position.y = 0.45 + Math.sin(elapsed * 0.8) * 0.16;

      for (let i = 0; i < sparkCount; i++) {
        const s = sparkData[i];
        const y = ((s.yBase + elapsed * s.speed + 3) % 6.8) - 2.6;
        _dummy.position.set(s.x + Math.sin(elapsed * 0.9 + s.phase) * 0.25, y, s.z);
        _dummy.rotation.set(elapsed + s.phase, elapsed * 0.7, 0);
        const sc = 0.6 + 0.45 * Math.sin(elapsed * 2.2 + s.phase);
        _dummy.scale.setScalar(sc);
        _dummy.updateMatrix();
        sparks.setMatrixAt(i, _dummy.matrix);
      }
      sparks.instanceMatrix.needsUpdate = true;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.14, 2.2, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.08, 2.2, delta);
    },
  };
}

function buildVinylStage(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Multi-part 3D spinning vinyl LP with brushed label, spindle, tonearm, and harmonic rings
  const group = new THREE.Group();
  group.position.set(0, 0.05, 0);

  const grooveTex = makeVinylGrooveTexture();
  const vinylGroup = new THREE.Group();

  const discMat = new THREE.MeshPhysicalMaterial({
    map: grooveTex,
    roughness: 0.26,
    metalness: 0.35,
    clearcoat: 0.88,
    clearcoatRoughness: 0.16,
  });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.045, 72), discMat);
  vinylGroup.add(disc);

  // Center warm tungsten vinyl label
  const labelMat = new THREE.MeshStandardMaterial({ color: primary, roughness: 0.65, metalness: 0.1 });
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.052, 48), labelMat);
  vinylGroup.add(label);

  // Inner sage/brass accent ring
  const labelRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.015, 10, 48),
    new THREE.MeshStandardMaterial({ color: secondary, metalness: 0.6, roughness: 0.35 })
  );
  labelRing.rotation.x = Math.PI / 2;
  labelRing.position.y = 0.028;
  vinylGroup.add(labelRing);

  // Brushed spindle pin
  const spindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.18, 20),
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#d6d3c9'), metalness: 0.92, roughness: 0.18 })
  );
  spindle.position.y = 0.06;
  vinylGroup.add(spindle);

  group.add(vinylGroup);

  // Harmonic floating acoustic torus rings surrounding the vinyl
  const harmonicRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = 1.9 + i * 0.28;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.014, 12, 96),
      new THREE.MeshStandardMaterial({
        color: i === 1 ? secondary : primary,
        emissive: i === 1 ? secondary : primary,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.6 - i * 0.14,
        roughness: 0.25,
      })
    );
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
    harmonicRings.push(ring);
  }

  // Stylized turntable tonearm assembly
  const armPivot = new THREE.Group();
  armPivot.position.set(1.55, 0.22, -1.15);
  const pivotBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.26, 0.28, 24),
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#302f2a'), metalness: 0.85, roughness: 0.28 })
  );
  armPivot.add(pivotBase);
  const armRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1.95, 12),
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#e2d7c2'), metalness: 0.92, roughness: 0.2 })
  );
  armRod.rotation.z = Math.PI / 2;
  armRod.rotation.y = Math.PI * 0.34;
  armRod.position.set(-0.46, 0.12, 0.78);
  armPivot.add(armRod);
  const headshell = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.07, 0.28),
    new THREE.MeshStandardMaterial({ color: primary, metalness: 0.75, roughness: 0.3 })
  );
  headshell.position.set(-0.92, 0.09, 1.56);
  headshell.rotation.y = -0.3;
  armPivot.add(headshell);
  group.add(armPivot);

  // Lighting
  scene.add(new THREE.HemisphereLight('#f6e7c8', '#1f201b', 0.95));
  const key = new THREE.DirectionalLight('#ffd79a', 2.4);
  key.position.set(3.5, 6, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(secondary, 1.1);
  rim.position.set(-4, 2, -3);
  scene.add(rim);

  group.rotation.x = 0.56;
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 38;
      camera.position.set(0.1, 2.3, 4.9);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      vinylGroup.rotation.y -= delta * 0.55;
      harmonicRings.forEach((ring, i) => {
        const s = 1 + Math.sin(elapsed * 1.4 - i * 0.85) * 0.055;
        ring.scale.set(s, s, 1);
        ring.position.y = Math.sin(elapsed * 1.0 + i * 0.6) * 0.06;
      });
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.56 + ptrY * 0.16, 2.8, delta);
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.28, 2.8, delta);
    },
    dispose: () => {
      grooveTex.dispose();
    },
  };
}

function buildOrbitalAstrolabe(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Serene architectural orbital astrolabe for minimalist launch countdown
  const group = new THREE.Group();
  group.position.set(0, 0.05, 0);

  const ringMat1 = new THREE.MeshStandardMaterial({ color: primary, metalness: 0.88, roughness: 0.24 });
  const ringMat2 = new THREE.MeshStandardMaterial({ color: secondary, metalness: 0.72, roughness: 0.22 });

  const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.022, 16, 128), ringMat1);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.016, 14, 110), ringMat2);
  const r3 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.02, 14, 96), ringMat1);
  r1.rotation.x = Math.PI * 0.35;
  r2.rotation.y = Math.PI * 0.3;
  r3.rotation.x = -Math.PI * 0.25;
  group.add(r1, r2, r3);

  // Inner faceted glass octahedron core
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.55, 0),
    new THREE.MeshPhysicalMaterial({
      color: secondary,
      metalness: 0.2,
      roughness: 0.1,
      transparent: true,
      opacity: 0.35,
      clearcoat: 1.0,
    })
  );
  const coreEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.58, 0)),
    new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.5 })
  );
  core.add(coreEdges);
  group.add(core);

  // Floating subtle dust points
  const count = 120;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 9 - 4.5;
    positions[i * 3 + 1] = (Math.sin(i * 78.233) * 12345.6789 % 1) * 6 - 3;
    positions[i * 3 + 2] = (Math.sin(i * 45.164) * 23456.7891 % 1) * 5 - 2.5;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ color: secondary, size: 0.045, transparent: true, opacity: 0.55 })
  );
  group.add(dust);

  scene.add(new THREE.HemisphereLight('#ffffff', '#cbd5e1', 1.35));
  const key = new THREE.DirectionalLight('#fff8eb', 1.9);
  key.position.set(5, 6, 5);
  scene.add(key);

  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 38;
      camera.position.set(0, 0, 6.2);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      r1.rotation.z += delta * 0.14;
      r1.rotation.y += delta * 0.06;
      r2.rotation.x += delta * 0.18;
      r2.rotation.z -= delta * 0.09;
      r3.rotation.y -= delta * 0.22;
      core.rotation.y += delta * 0.35;
      core.rotation.x = Math.sin(elapsed * 0.6) * 0.28;
      dust.rotation.y = elapsed * 0.025;
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.22, 2.5, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.15, 2.5, delta);
    },
  };
}

function buildGridMatrix(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Architectural floating wireframe/extruded design-system grid matrix for course hero
  const group = new THREE.Group();
  group.position.set(0, -0.3, -1.2);

  const count = 36;
  const tileGeo = new THREE.BoxGeometry(0.66, 0.1, 0.66);
  const tileMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1e293b'),
    metalness: 0.55,
    roughness: 0.32,
  });
  const tiles = new THREE.InstancedMesh(tileGeo, tileMat, count);
  const meta: Array<{ x: number; z: number; phase: number; accent: boolean }> = [];
  let idx = 0;
  for (let gx = -2.5; gx <= 2.5; gx += 1) {
    for (let gz = -2.5; gz <= 2.5; gz += 1) {
      const accent = (Math.abs(gx) + Math.abs(gz)) % 3 < 0.1;
      meta.push({ x: gx * 0.88, z: gz * 0.88, phase: (gx * 0.6 + gz * 0.8), accent });
      _cA.copy(accent ? primary : new THREE.Color('#1e293b'));
      _cB.copy(secondary);
      if (accent) _cA.lerp(_cB, 0.35);
      tiles.setColorAt(idx, _cA);
      idx++;
    }
  }
  if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
  tiles.frustumCulled = false;
  group.add(tiles);

  // Subtle floating frame outline
  const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(5.6, 0.04, 5.6));
  const frame = new THREE.LineSegments(
    frameGeo,
    new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.4 })
  );
  frame.position.y = -0.35;
  group.add(frame);

  scene.add(new THREE.HemisphereLight('#bfe9ff', '#0f172a', 1.1));
  const key = new THREE.DirectionalLight('#fff2df', 1.9);
  key.position.set(5, 8, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(primary, 1.4);
  rim.position.set(-4, 2, -3);
  scene.add(rim);

  scene.fog = new THREE.FogExp2('#0f172a', 0.085);
  group.rotation.set(0.42, 0.62, 0);
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 38;
      camera.position.set(0, 2.2, 6.2);
      camera.lookAt(0, -0.3, -1.2);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      for (let i = 0; i < count; i++) {
        const m = meta[i];
        const wave = Math.sin(elapsed * 1.4 + m.phase) * 0.24;
        const lift = m.accent ? 0.2 + wave : wave * 0.7;
        _dummy.position.set(m.x, lift, m.z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(1, m.accent ? 1.55 : 0.9, 1);
        _dummy.updateMatrix();
        tiles.setMatrixAt(i, _dummy.matrix);
      }
      tiles.instanceMatrix.needsUpdate = true;
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, 0.62 + elapsed * 0.05 + ptrX * 0.28, 2.6, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.42 + ptrY * 0.14, 2.6, delta);
    },
  };
}

function buildGlobeRoutes(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Interactive meridian travel globe with curved flight arcs and destination beacons
  const group = new THREE.Group();
  group.position.set(0, 0, 0);

  const radius = 1.65;
  const globeGroup = new THREE.Group();

  // Translucent dark ocean core
  const ocean = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.985, 48, 36),
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c2f3a'),
      roughness: 0.28,
      metalness: 0.25,
      clearcoat: 0.75,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.88,
    })
  );
  globeGroup.add(ocean);

  // Crisp latitude/longitude meridian grid lines
  const wireMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#7dd3e8'),
    wireframe: true,
    transparent: true,
    opacity: 0.24,
  });
  const meridian = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), wireMat);
  globeGroup.add(meridian);

  // Tilted equatorial compass ring
  const eqRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 1.24, 0.018, 12, 96),
    new THREE.MeshStandardMaterial({ color: secondary, metalness: 0.82, roughness: 0.24 })
  );
  eqRing.rotation.x = Math.PI * 0.5;
  globeGroup.add(eqRing);

  const cities: Array<[number, number]> = [
    [32.6, -16.9], // Madeira
    [60.5, 5.3],   // Norway fjords
    [43.9, 4.8],   // Provence
    [22.5, 88.3],  // Kolkata
    [35.7, 139.7], // Tokyo
    [-8.4, 115.2], // Bali
    [40.7, -74.0], // New York
  ];

  const latLonToVec = (lat: number, lon: number, r: number, target: THREE.Vector3) => {
    const phi = THREE.MathUtils.degToRad(90 - lat);
    const theta = THREE.MathUtils.degToRad(lon + 180);
    target.set(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
    return target;
  };

  // Destination beacon pins (InstancedMesh)
  const pinGeo = new THREE.SphereGeometry(0.055, 12, 12);
  const pinMat = new THREE.MeshStandardMaterial({
    color: secondary,
    emissive: secondary,
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });
  const pins = new THREE.InstancedMesh(pinGeo, pinMat, cities.length);
  const cityVecs: THREE.Vector3[] = [];
  cities.forEach(([lat, lon], idx) => {
    const p = latLonToVec(lat, lon, radius * 1.01, new THREE.Vector3());
    cityVecs.push(p);
    _dummy.position.copy(p);
    _dummy.rotation.set(0, 0, 0);
    _dummy.scale.setScalar(1);
    _dummy.updateMatrix();
    pins.setMatrixAt(idx, _dummy.matrix);
  });
  pins.instanceMatrix.needsUpdate = true;
  pins.computeBoundingSphere();
  globeGroup.add(pins);

  // Curved flight route arcs
  const arcPairs = [
    [0, 1],
    [0, 2],
    [2, 3],
    [3, 4],
    [3, 5],
    [6, 0],
    [1, 6],
  ];
  const arcMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f6d5a8'),
    emissive: secondary,
    emissiveIntensity: 0.65,
    metalness: 0.4,
    roughness: 0.25,
    transparent: true,
    opacity: 0.88,
  });
  arcPairs.forEach(([aIdx, bIdx]) => {
    const start = cityVecs[aIdx];
    const end = cityVecs[bIdx];
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    mid.normalize().multiplyScalar(radius + Math.min(0.68, dist * 0.26));
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.014, 8, false), arcMat);
    globeGroup.add(tube);
  });

  // Orbiting miniature paper/brass glider satellites (InstancedMesh)
  const satCount = 10;
  const satGeo = new THREE.OctahedronGeometry(0.05, 0);
  const satMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fff1d6'),
    emissive: primary,
    emissiveIntensity: 0.6,
  });
  const sats = new THREE.InstancedMesh(satGeo, satMat, satCount);
  sats.frustumCulled = false;
  group.add(sats);

  globeGroup.rotation.z = 0.22;
  group.add(globeGroup);

  scene.add(new THREE.HemisphereLight('#d6f3ff', '#0b222a', 1.15));
  const key = new THREE.DirectionalLight('#ffe8c2', 2.4);
  key.position.set(5, 5, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(secondary, 1.5);
  rim.position.set(-5, -2, -4);
  scene.add(rim);

  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 38;
      camera.position.set(0, 0.35, 5.2);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      globeGroup.rotation.y += delta * 0.22;
      eqRing.rotation.z -= delta * 0.14;
      for (let i = 0; i < cities.length; i++) {
        const s = 0.85 + 0.45 * Math.sin(elapsed * 2.4 + i * 0.9);
        _dummy.position.copy(cityVecs[i]);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(s);
        _dummy.updateMatrix();
        pins.setMatrixAt(i, _dummy.matrix);
      }
      pins.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < satCount; i++) {
        const a = (i / satCount) * Math.PI * 2 + elapsed * (0.28 + (i % 3) * 0.08);
        const r = radius * 1.24 + (i % 2) * 0.14;
        _dummy.position.set(Math.cos(a) * r, Math.sin(a * 1.3 + i) * 0.55, Math.sin(a) * r);
        _dummy.rotation.set(elapsed, elapsed * 0.8, 0);
        _dummy.scale.setScalar(0.85);
        _dummy.updateMatrix();
        sats.setMatrixAt(i, _dummy.matrix);
      }
      sats.instanceMatrix.needsUpdate = true;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.36, 2.8, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.22, 2.8, delta);
    },
  };
}

function buildCodeConstellation(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Minimal architectural precision node network for software developer portfolio hero
  const group = new THREE.Group();
  group.position.set(0, 0, 0);

  const count = 28;
  const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: primary,
    metalness: 0.72,
    roughness: 0.25,
  });
  const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, count);
  nodes.frustumCulled = false;

  const seeds = Array.from({ length: count }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 1.45 + (i % 4) * 0.28;
    return {
      base: new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.82,
        r * Math.sin(phi) * Math.sin(theta) * 0.8
      ),
      phase: i * 0.55,
      speed: 0.5 + (i % 5) * 0.14,
      accent: i % 4 === 0,
    };
  });
  for (let i = 0; i < count; i++) {
    nodes.setColorAt(i, seeds[i].accent ? secondary : primary);
  }
  if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
  group.add(nodes);

  // Build nearest-neighbor graph edges once
  const edgePts: number[] = [];
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      if (seeds[i].base.distanceTo(seeds[j].base) < 1.55) {
        edgePts.push(
          seeds[i].base.x, seeds[i].base.y, seeds[i].base.z,
          seeds[j].base.x, seeds[j].base.y, seeds[j].base.z
        );
      }
    }
  }
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePts, 3));
  const edges = new THREE.LineSegments(
    edgeGeo,
    new THREE.LineBasicMaterial({ color: secondary, transparent: true, opacity: 0.36 })
  );
  group.add(edges);

  // Inner precision wireframe cube
  const innerCube = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 1.15, 1.15)),
    new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.48 })
  );
  group.add(innerCube);

  // Outer blueprint orbital ring
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.012, 10, 96),
    new THREE.MeshStandardMaterial({ color: secondary, metalness: 0.65, roughness: 0.28, transparent: true, opacity: 0.6 })
  );
  orbitRing.rotation.x = Math.PI * 0.42;
  orbitRing.rotation.y = 0.28;
  group.add(orbitRing);

  scene.add(new THREE.HemisphereLight('#f8fafc', '#94a3b8', 1.3));
  const key = new THREE.DirectionalLight('#ffffff', 2.0);
  key.position.set(4, 5, 5);
  scene.add(key);

  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 38;
      camera.position.set(0, 0.2, 5.4);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      group.rotation.y += delta * 0.14;
      innerCube.rotation.x -= delta * 0.28;
      innerCube.rotation.y += delta * 0.22;
      orbitRing.rotation.z += delta * 0.12;

      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        const bob = Math.sin(elapsed * s.speed + s.phase) * 0.06;
        _dummy.position.set(s.base.x, s.base.y + bob, s.base.z);
        _dummy.rotation.set(elapsed * 0.4 + s.phase, elapsed * 0.3, 0);
        const sc = s.accent ? 1.25 + Math.sin(elapsed * 1.8 + s.phase) * 0.2 : 0.78;
        _dummy.scale.setScalar(sc);
        _dummy.updateMatrix();
        nodes.setMatrixAt(i, _dummy.matrix);
      }
      nodes.instanceMatrix.needsUpdate = true;

      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.24, 3.0, delta);
      group.rotation.z = THREE.MathUtils.damp(group.rotation.z, -ptrX * 0.14, 3.0, delta);
    },
  };
}

function buildKineticSculpture(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Museum-lit brutalist/editorial kinetic sculpture for creative agency manifesto
  const group = new THREE.Group();
  group.position.set(0, -0.05, 0);

  const matteDark = new THREE.MeshStandardMaterial({
    color: primary,
    roughness: 0.52,
    metalness: 0.35,
  });
  const accentMetal = new THREE.MeshPhysicalMaterial({
    color: secondary,
    roughness: 0.2,
    metalness: 0.88,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#dad5ca'),
    roughness: 0.84,
    metalness: 0.04,
  });

  // Grounded stone gallery plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.22, 0.22, 48), stoneMat);
  plinth.position.y = -1.42;
  group.add(plinth);

  // Outer sculpted matte dark torus frame
  const outerTorus = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.16, 28, 96), matteDark);
  group.add(outerTorus);

  // Mid counter-rotating accent brushed metal ring
  const midRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.075, 20, 84), accentMetal);
  midRing.rotation.x = Math.PI * 0.35;
  group.add(midRing);

  // Inner beveled extruded monolith prism
  const hexShape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 0.42;
    const y = Math.sin(a) * 0.42;
    if (i === 0) hexShape.moveTo(x, y);
    else hexShape.lineTo(x, y);
  }
  hexShape.closePath();
  const prismGeo = new THREE.ExtrudeGeometry(hexShape, {
    depth: 0.44,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3,
  });
  prismGeo.center();
  const prism = new THREE.Mesh(prismGeo, stoneMat);
  group.add(prism);

  // Floating brass counterbalance spheres
  const satA = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), accentMetal);
  satA.position.set(1.26, 0, 0);
  outerTorus.add(satA);

  const satB = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 20), matteDark);
  satB.position.set(-0.86, 0, 0);
  midRing.add(satB);

  const shadowTex = makeContactShadowTexture();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.4),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.38, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.54;
  group.add(shadow);

  scene.add(new THREE.HemisphereLight('#fffaf0', '#b8b0a1', 1.3));
  const key = new THREE.DirectionalLight('#fff2dc', 2.25);
  key.position.set(4.5, 6.5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(secondary, 1.15);
  rim.position.set(-4, 2, -4);
  scene.add(rim);

  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 34;
      camera.position.set(0, 0.25, 5.2);
      camera.lookAt(0, -0.1, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      outerTorus.rotation.y += delta * 0.28;
      outerTorus.rotation.x = Math.sin(elapsed * 0.36) * 0.18;
      midRing.rotation.x -= delta * 0.42;
      midRing.rotation.z += delta * 0.18;
      prism.rotation.y -= delta * 0.36;
      prism.rotation.x = Math.cos(elapsed * 0.5) * 0.25;
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.35, 2.8, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.18, 2.8, delta);
    },
    dispose: () => {
      shadowTex.dispose();
    },
  };
}

function buildZenRipples(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Calm breathing concentric water ripple rings and smooth balanced river stones
  const group = new THREE.Group();
  group.position.set(0, -0.2, 0);

  const rippleCount = 5;
  const ripples: THREE.Mesh[] = [];
  for (let i = 0; i < rippleCount; i++) {
    const r = 0.85 + i * 0.42;
    const mat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? secondary : primary,
      metalness: 0.45,
      roughness: 0.25,
      transparent: true,
      opacity: 0.55 - i * 0.08,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.016, 12, 96), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.35;
    group.add(ring);
    ripples.push(ring);
  }

  // Stacked balanced zen cairn (3 distinct smooth organic river stones)
  const stoneMats = [
    new THREE.MeshStandardMaterial({ color: primary, roughness: 0.72, metalness: 0.05 }),
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#cfc6b4'), roughness: 0.86, metalness: 0.02 }),
    new THREE.MeshStandardMaterial({ color: secondary, roughness: 0.48, metalness: 0.2 }),
  ];
  const cairn = new THREE.Group();
  const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 24), stoneMats[0]);
  s1.scale.set(1.25, 0.46, 1.05);
  s1.position.y = 0;
  const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), stoneMats[1]);
  s2.scale.set(1.18, 0.44, 0.98);
  s2.position.set(0.05, 0.5, -0.02);
  s2.rotation.y = 0.5;
  const s3 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 20), stoneMats[2]);
  s3.scale.set(1.12, 0.52, 0.92);
  s3.position.set(-0.02, 0.86, 0.02);
  cairn.add(s1, s2, s3);
  group.add(cairn);

  // Soft sunlit pollen / breathwork particles (InstancedMesh)
  const moteCount = 32;
  const motes = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.036, 10, 10),
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#fff3dc'), emissive: secondary, emissiveIntensity: 0.7 }),
    moteCount
  );
  motes.frustumCulled = false;
  group.add(motes);

  const shadowTex = makeContactShadowTexture();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 3.5),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.34, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.36;
  group.add(shadow);

  scene.add(new THREE.HemisphereLight('#fff8eb', '#c8c3b5', 1.35));
  const key = new THREE.DirectionalLight('#ffecd1', 2.0);
  key.position.set(4, 6.5, 4);
  scene.add(key);

  group.rotation.x = 0.25;
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 34;
      camera.position.set(0, 1.55, 5.1);
      camera.lookAt(0, 0.1, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      const breath = Math.sin(elapsed * 0.85);
      cairn.position.y = breath * 0.09;
      cairn.rotation.y += delta * 0.12;

      ripples.forEach((ring, i) => {
        const phase = (elapsed * 0.4 + i / rippleCount) % 1;
        const scale = 0.65 + phase * 1.15;
        ring.scale.set(scale, scale, 1);
        const m = ring.material as THREE.MeshStandardMaterial;
        m.opacity = (1 - phase) * 0.52;
      });

      for (let i = 0; i < moteCount; i++) {
        const a = (i / moteCount) * Math.PI * 2 + elapsed * 0.14;
        const r = 1.2 + (i % 4) * 0.32;
        const y = ((elapsed * 0.18 + i * 0.25) % 2.4) - 0.3;
        _dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(0.65 + 0.4 * Math.sin(elapsed * 1.6 + i));
        _dummy.updateMatrix();
        motes.setMatrixAt(i, _dummy.matrix);
      }
      motes.instanceMatrix.needsUpdate = true;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.28, 2.2, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.25 + ptrY * 0.15, 2.2, delta);
    },
    dispose: () => {
      shadowTex.dispose();
    },
  };
}

function buildConfettiSculpt(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Playful sculptural celebration scene: glossy floating balloons, party ribbon knot, and confetti shards
  const group = new THREE.Group();

  const ribbonMat = new THREE.MeshPhysicalMaterial({
    color: primary,
    metalness: 0.65,
    roughness: 0.18,
    clearcoat: 1.0,
  });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.16, 96, 16, 2, 3), ribbonMat);
  knot.position.set(0, 0.1, -0.3);
  group.add(knot);

  const balloonSpecs: Array<[number, number, number, number, THREE.Color]> = [
    [-1.45, 0.65, 0.35, 0.42, primary],
    [1.45, 0.8, 0.1, 0.38, new THREE.Color('#f59e0b')],
    [1.15, -0.65, 0.5, 0.32, secondary],
    [-1.25, -0.7, 0.4, 0.28, new THREE.Color('#fb7185')],
  ];
  const balloons: THREE.Group[] = [];
  balloonSpecs.forEach(([x, y, z, r, col]) => {
    const bg = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(r, 28, 24),
      new THREE.MeshPhysicalMaterial({
        color: col,
        roughness: 0.14,
        metalness: 0.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      })
    );
    body.scale.set(1, 1.12, 1);
    const tail = new THREE.Mesh(
      new THREE.ConeGeometry(r * 0.18, r * 0.22, 12),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 })
    );
    tail.position.y = -r * 1.15;
    bg.add(body, tail);
    bg.position.set(x, y, z);
    group.add(bg);
    balloons.push(bg);
  });

  // Shimmering geometric confetti (InstancedMesh)
  const confettiCount = 56;
  const confettiGeo = new THREE.BoxGeometry(0.18, 0.02, 0.1);
  const confettiMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#ffffff'), metalness: 0.72, roughness: 0.22 });
  const confetti = new THREE.InstancedMesh(confettiGeo, confettiMat, confettiCount);
  const palette = [primary, new THREE.Color('#f59e0b'), new THREE.Color('#fb7185'), new THREE.Color('#38bdf8'), new THREE.Color('#fde68a')];
  const cSeeds = Array.from({ length: confettiCount }, (_, i) => {
    confetti.setColorAt(i, palette[i % palette.length]);
    return {
      x: ((i * 13.7) % 5.2) - 2.6,
      yBase: ((i * 9.3) % 4.4) - 2.2,
      z: ((i * 7.1) % 2.8) - 1.4,
      speed: 0.3 + (i % 6) * 0.12,
      phase: i * 0.65,
    };
  });
  if (confetti.instanceColor) confetti.instanceColor.needsUpdate = true;
  confetti.frustumCulled = false;
  group.add(confetti);

  scene.add(new THREE.HemisphereLight('#fff7ed', '#334155', 1.25));
  const key = new THREE.DirectionalLight('#fff2da', 2.2);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#fda4af', 1.2);
  rim.position.set(-4, 2, -3);
  scene.add(rim);

  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 40;
      camera.position.set(0, 0.15, 5.2);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      knot.rotation.y += delta * 0.35;
      knot.rotation.x += delta * 0.18;
      balloons.forEach((b, i) => {
        b.position.y = balloonSpecs[i][1] + Math.sin(elapsed * 1.15 + i * 1.4) * 0.16;
        b.rotation.z = Math.sin(elapsed * 0.9 + i) * 0.08;
      });
      for (let i = 0; i < confettiCount; i++) {
        const s = cSeeds[i];
        const y = ((s.yBase - elapsed * s.speed + 2.2) % 4.4 + 4.4) % 4.4 - 2.2;
        _dummy.position.set(s.x + Math.sin(elapsed * 1.1 + s.phase) * 0.18, y, s.z);
        _dummy.rotation.set(elapsed * 1.6 + s.phase, elapsed * 1.2 + s.phase, elapsed * 0.8);
        _dummy.scale.setScalar(1);
        _dummy.updateMatrix();
        confetti.setMatrixAt(i, _dummy.matrix);
      }
      confetti.instanceMatrix.needsUpdate = true;
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.32, 2.8, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.18, 2.8, delta);
    },
  };
}

function buildRoyalDiyas(
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  // Heritage twilight courtyard scene: sculpted brass diyas with warm flickering flames & floating golden marigold dust
  const group = new THREE.Group();

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: primary,
    metalness: 0.9,
    roughness: 0.24,
    clearcoat: 0.5,
  });
  const flameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fff3b0'),
    emissive: new THREE.Color('#ff9d2e'),
    emissiveIntensity: 1.9,
    roughness: 0.1,
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: primary,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  });

  // Sculpted brass diya profile (LatheGeometry)
  const diyaProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.18, 0),
    new THREE.Vector2(0.32, 0.1),
    new THREE.Vector2(0.36, 0.18),
    new THREE.Vector2(0.28, 0.16),
    new THREE.Vector2(0.14, 0.06),
    new THREE.Vector2(0, 0.06),
  ];
  const bowlGeo = new THREE.LatheGeometry(diyaProfile, 28);
  const flameGeo = new THREE.ConeGeometry(0.06, 0.2, 12);
  const haloGeo = new THREE.SphereGeometry(0.38, 16, 12);

  const diyaSpecs = [
    [-2.4, -0.55, -0.6, 1.05],
    [2.3, -0.45, -0.4, 1.15],
    [-1.65, 0.95, -1.8, 0.72],
    [1.8, 1.05, -2.0, 0.76],
    [0.0, -1.15, -0.35, 1.25],
    [-3.1, 0.5, -2.2, 0.68],
    [3.0, 0.6, -2.4, 0.7],
  ];
  const diyas: Array<{ root: THREE.Group; flame: THREE.Mesh; baseY: number; phase: number }> = [];
  diyaSpecs.forEach(([x, y, z, scale], i) => {
    const root = new THREE.Group();
    const bowl = new THREE.Mesh(bowlGeo, brassMat);
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(0, 0.22, 0);
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.set(0, 0.2, 0);
    root.add(bowl, flame, halo);
    root.position.set(x, y, z);
    root.scale.setScalar(scale);
    group.add(root);
    diyas.push({ root, flame, baseY: y, phase: i * 1.1 });
  });

  // Rising golden sandalwood/candlelight embers (InstancedMesh)
  const emberCount = 72;
  const emberGeo = new THREE.OctahedronGeometry(0.042, 0);
  const emberMat = new THREE.MeshStandardMaterial({
    color: secondary,
    emissive: primary,
    emissiveIntensity: 1.35,
    roughness: 0.2,
  });
  const embers = new THREE.InstancedMesh(emberGeo, emberMat, emberCount);
  const eSeeds = Array.from({ length: emberCount }, (_, i) => ({
    x: ((i * 17.3) % 9.2) - 4.6,
    yBase: ((i * 5.9) % 5.2) - 2.6,
    z: ((i * 11.1) % 4.2) - 2.8,
    speed: 0.25 + (i % 6) * 0.08,
    phase: i * 0.73,
  }));
  embers.frustumCulled = false;
  group.add(embers);

  // Subtle decorative royal ring halo behind couple name
  const archRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.015, 10, 96),
    new THREE.MeshStandardMaterial({ color: primary, metalness: 0.85, roughness: 0.25, transparent: true, opacity: 0.4 })
  );
  archRing.position.set(0, 0.05, -2.2);
  group.add(archRing);

  scene.add(new THREE.HemisphereLight('#ffe5b4', '#1d0b10', 0.9));
  const key = new THREE.DirectionalLight('#ffd89c', 2.0);
  key.position.set(3, 5, 4);
  scene.add(key);

  scene.fog = new THREE.FogExp2('#1d0b10', 0.08);
  scene.add(group);

  return {
    group,
    setCamera: (camera) => {
      camera.fov = 42;
      camera.position.set(0, 0.1, 5.4);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    },
    update: (elapsed, delta, ptrX, ptrY) => {
      archRing.rotation.z += delta * 0.06;
      diyas.forEach((d) => {
        d.root.position.y = d.baseY + Math.sin(elapsed * 0.9 + d.phase) * 0.12;
        d.root.rotation.y = Math.sin(elapsed * 0.45 + d.phase) * 0.25;
        const flicker = 0.9 + 0.18 * Math.sin(elapsed * 7.5 + d.phase) + 0.08 * Math.cos(elapsed * 13.0 + d.phase);
        d.flame.scale.set(0.95, flicker, 0.95);
      });
      for (let i = 0; i < emberCount; i++) {
        const s = eSeeds[i];
        const y = ((s.yBase + elapsed * s.speed + 2.6) % 5.4) - 2.6;
        _dummy.position.set(s.x + Math.sin(elapsed * 0.7 + s.phase) * 0.22, y, s.z);
        _dummy.rotation.set(elapsed + s.phase, elapsed * 0.6, 0);
        const sc = 0.55 + 0.5 * Math.sin(elapsed * 2.1 + s.phase);
        _dummy.scale.setScalar(sc);
        _dummy.updateMatrix();
        embers.setMatrixAt(i, _dummy.matrix);
      }
      embers.instanceMatrix.needsUpdate = true;
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, ptrX * 0.16, 2.2, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, ptrY * 0.1, 2.2, delta);
    },
  };
}

function createSceneForPreset(
  preset: PresetId,
  scene: THREE.Scene,
  primary: THREE.Color,
  secondary: THREE.Color
): SceneController {
  switch (preset) {
    case 'geodesic-core':
      return buildGeodesicCore(scene, primary, secondary);
    case 'glass-layers':
      return buildGlassLayers(scene, primary, secondary);
    case 'hardware-dial':
      return buildHardwareDial(scene, primary, secondary);
    case 'pavilion-model':
      return buildPavilionModel(scene, primary, secondary);
    case 'festival-wave':
      return buildFestivalWave(scene, primary, secondary);
    case 'vinyl-stage':
      return buildVinylStage(scene, primary, secondary);
    case 'orbital-astrolabe':
      return buildOrbitalAstrolabe(scene, primary, secondary);
    case 'globe-routes':
      return buildGlobeRoutes(scene, primary, secondary);
    case 'code-constellation':
      return buildCodeConstellation(scene, primary, secondary);
    case 'kinetic-sculpture':
      return buildKineticSculpture(scene, primary, secondary);
    case 'zen-ripples':
      return buildZenRipples(scene, primary, secondary);
    case 'confetti-sculpt':
      return buildConfettiSculpt(scene, primary, secondary);
    case 'royal-diyas':
      return buildRoyalDiyas(scene, primary, secondary);
    case 'grid-matrix':
    default:
      return buildGridMatrix(scene, primary, secondary);
  }
}

export function mountScene(container: HTMLElement): MountedInstance | null {
  if (container.getAttribute('data-wc-three-mounted') === '1') return null;
  const preset = (container.getAttribute('data-wc-three') || 'orbital-astrolabe') as PresetId;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !SOFTWARE_GL,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  container.setAttribute('data-wc-three-mounted', '1');
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(SOFTWARE_GL ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const canvas = renderer.domElement;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRt = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRt.texture;
  pmrem.dispose();

  const w = Math.max(1, container.clientWidth);
  const h = Math.max(1, container.clientHeight);
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 80);

  const primary = readCssColor(container, '--wc-primary', '#10b981');
  const secondary = readCssColor(container, '--wc-secondary', '#38bdf8');
  const controller = createSceneForPreset(preset, scene, primary, secondary);
  controller.setCamera(camera);
  renderer.setSize(w, h, false);

  if (!SOFTWARE_GL) {
    try {
      renderer.compile(scene, camera);
    } catch {
      // Ignore precompile warnings
    }
  }

  // Mark container active so fallback imagery can softly hide/fade if configured
  container.classList.add('wc-three-ready');
  const host = container.closest('[data-wc-three-host]') || container.parentElement;
  if (host) host.classList.add('has-wc-three');

  // Pointer parallax tracking (works smoothly anywhere inside host or window)
  let targetPtrX = 0;
  let targetPtrY = 0;
  let ptrX = 0;
  let ptrY = 0;
  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetPtrX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1.2, 1.2);
    targetPtrY = THREE.MathUtils.clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1.2, 1.2);
  };
  const onPointerLeave = () => {
    targetPtrX = 0;
    targetPtrY = 0;
  };
  const listenEl = (host || container) as HTMLElement;
  listenEl.addEventListener('pointermove', onPointerMove, { passive: true });
  listenEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let disposed = false;
  let visible = true;
  let contextLost = false;
  let frameId = 0;
  let timerId = 0;
  const clock = new THREE.Clock();

  const onResize = () => {
    if (disposed || contextLost) return;
    const nw = Math.max(1, container.clientWidth);
    const nh = Math.max(1, container.clientHeight);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh, false);
    if (prefersReduced) {
      controller.update(0, 0, 0, 0);
      renderer.render(scene, camera);
    }
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
  if (ro) ro.observe(container);
  window.addEventListener('resize', onResize, { passive: true });

  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            visible = entries.some((e) => e.isIntersecting);
          },
          { threshold: 0.01 }
        )
      : null;
  if (io) io.observe(container);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    container.classList.remove('wc-three-ready');
  };
  const onContextRestored = () => {
    contextLost = false;
    container.classList.add('wc-three-ready');
    onResize();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          timerId = window.setTimeout(cb, 80);
        }
      };
      timerId = window.setTimeout(poll, 5);
    } else {
      timerId = window.setTimeout(cb, 120);
    }
  }

  function tick() {
    if (disposed) return;
    if (!visible || contextLost) {
      if (SOFTWARE_GL) {
        timerId = window.setTimeout(tick, 180);
      } else {
        frameId = requestAnimationFrame(tick);
      }
      return;
    }
    const delta = Math.min(clock.getDelta(), 0.06);
    const elapsed = clock.getElapsedTime();
    ptrX = THREE.MathUtils.damp(ptrX, targetPtrX, 4.0, delta);
    ptrY = THREE.MathUtils.damp(ptrY, targetPtrY, 4.0, delta);
    controller.update(elapsed, delta, ptrX, ptrY);
    renderer.render(scene, camera);

    if (SOFTWARE_GL) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);
  }

  // Initial draw
  controller.update(0.2, 0.016, 0, 0);
  renderer.render(scene, camera);
  if (!prefersReduced) {
    if (SOFTWARE_GL) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);
  }

  // Reference _v3 so tree-shaking remains tidy if unused
  _v3.set(0, 0, 0);

  return {
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      window.removeEventListener('resize', onResize);
      listenEl.removeEventListener('pointermove', onPointerMove);
      listenEl.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      controller.dispose?.();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      envRt.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) container.removeChild(canvas);
      container.removeAttribute('data-wc-three-mounted');
      container.classList.remove('wc-three-ready');
    },
  };
}

const activeInstances: MountedInstance[] = [];

export function mountAll(): void {
  document.querySelectorAll<HTMLElement>('[data-wc-three]').forEach((el) => {
    const inst = mountScene(el);
    if (inst) activeInstances.push(inst);
  });
}

export function disposeAll(): void {
  while (activeInstances.length) {
    activeInstances.pop()?.destroy();
  }
}

declare global {
  interface Window {
    WCTHREE?: {
      mountAll: () => void;
      mountScene: (container: HTMLElement) => MountedInstance | null;
      disposeAll: () => void;
    };
  }
}

window.WCTHREE = { mountAll, mountScene, disposeAll };

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAll, { once: true });
} else {
  mountAll();
}
window.addEventListener('beforeunload', disposeAll);
