import * as THREE from 'three';

/**
 * Stint, built from code: no model file to download, and every colour can come
 * from the CMS.
 *
 * Units are centimetres. The real object is 62 mm across and 24 mm tall, so
 * the body radius is 3.1 and the top of the dial sits at y = 2.4. The origin is
 * the centre of the base, so flipping the object turns it about its middle.
 */

export const LIGHTS = 60;
const HEIGHT = 2.4;
/** Where the port sits, clockwise from twelve o'clock seen from above. */
export const PORT_ANGLE = (228 / 180) * Math.PI;

export interface StintColors {
  body: string;
  dial: string;
  ring: string;
}

export interface StintModel {
  /** Root group. Rotate this to flip or turn the whole object. */
  root: THREE.Group;
  /** The dial alone, so it can turn independently. */
  dial: THREE.Group;
  /** How many of the 60 lights are on, 0 to 60. Fractions dim the last one. */
  setLit(count: number): void;
  setColors(colors: StintColors): void;
  dispose(): void;
}

/** A lathe profile for the body: a soft-edged puck with a slight waist. */
function bodyProfile() {
  const pts: THREE.Vector2[] = [];
  const r = 3.1;
  const fillet = 0.28;
  pts.push(new THREE.Vector2(0, 0.14));
  pts.push(new THREE.Vector2(r - fillet - 0.1, 0.14));
  // Lower fillet.
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - fillet + Math.cos(a) * fillet, 0.14 + fillet + Math.sin(a) * fillet));
  }
  pts.push(new THREE.Vector2(r, 1.62));
  // Upper edge: a small chamfer up to the light ring.
  pts.push(new THREE.Vector2(r - 0.06, 1.7));
  pts.push(new THREE.Vector2(r - 0.18, 1.72));
  pts.push(new THREE.Vector2(0, 1.72));
  return pts;
}

/**
 * The dial's side, knurled. A cylinder with enough radial segments that every
 * other ring of vertices can be pushed in, giving straight vertical ridges that
 * catch the light the way a machined edge does.
 */
function knurledDial() {
  const ridges = 120;
  const geo = new THREE.CylinderGeometry(2.62, 2.66, 0.5, ridges * 2, 1, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const radius = Math.hypot(v.x, v.z);
    if (radius < 2.5) continue; // cap centre vertices
    const angle = Math.atan2(v.z, v.x);
    const segment = Math.round(((angle + Math.PI) / (Math.PI * 2)) * ridges * 2);
    const depth = segment % 2 === 0 ? 0 : 0.03;
    const scale = (radius - depth) / radius;
    pos.setXYZ(i, v.x * scale, v.y, v.z * scale);
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildStint(colors: StintColors): StintModel {
  const root = new THREE.Group();
  const disposables: { dispose(): void }[] = [];
  const track = <T extends { dispose(): void }>(x: T) => {
    disposables.push(x);
    return x;
  };

  // Bead-blasted anodising: metallic, but rough enough that reflections are
  // soft. That is what keeps it from looking like chrome.
  const bodyMat = track(
    new THREE.MeshPhysicalMaterial({
      color: colors.body,
      metalness: 0.85,
      roughness: 0.42,
      clearcoat: 0.15,
      clearcoatRoughness: 0.6,
    }),
  );
  const dialMat = track(
    new THREE.MeshPhysicalMaterial({ color: colors.dial, metalness: 0.95, roughness: 0.28 }),
  );
  const footMat = track(new THREE.MeshStandardMaterial({ color: '#202225', roughness: 0.95 }));

  const body = new THREE.Mesh(track(new THREE.LatheGeometry(bodyProfile(), 128)), bodyMat);
  root.add(body);

  const foot = new THREE.Mesh(track(new THREE.CylinderGeometry(2.72, 2.72, 0.14, 96)), footMat);
  foot.position.y = 0.07;
  root.add(foot);

  // The light ring: a frosted band split into 60 cells, coloured per vertex.
  // Each light gets three slices of the band and the fourth is a dark gap, so
  // it reads as separate lights behind glass. One draw call, no textures.
  const SLICES = 4;
  const bandGeo = track(
    new THREE.CylinderGeometry(2.9, 2.94, 0.2, LIGHTS * SLICES, 1, true).toNonIndexed(),
  );
  const bandPos = bandGeo.attributes.position;
  const bandColors = new Float32Array(bandPos.count * 3);
  bandGeo.setAttribute('color', new THREE.BufferAttribute(bandColors, 3));
  // Which light each triangle belongs to, or -1 for a gap. Worked out once
  // from the triangle's angle; light 0 is at twelve o'clock (-z) and they run
  // clockwise seen from above, like a clock.
  const cellOf = new Int16Array(bandPos.count / 3);
  for (let t = 0; t < cellOf.length; t++) {
    let x = 0;
    let z = 0;
    for (let k = 0; k < 3; k++) {
      x += bandPos.getX(t * 3 + k);
      z += bandPos.getZ(t * 3 + k);
    }
    const clockwise = (Math.atan2(x, -z) + Math.PI * 2) % (Math.PI * 2);
    const slice = Math.floor((clockwise / (Math.PI * 2)) * LIGHTS * SLICES);
    cellOf[t] = slice % SLICES === SLICES - 1 ? -1 : Math.floor(slice / SLICES);
  }
  const band = new THREE.Mesh(
    bandGeo,
    track(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })),
  );
  band.position.y = 1.82;
  root.add(band);

  // Dial: knurled side, a shallow dished top and an indicator notch.
  const dial = new THREE.Group();
  dial.position.y = 1.92;
  const dialSide = new THREE.Mesh(track(knurledDial()), dialMat);
  dialSide.position.y = 0.25;
  dial.add(dialSide);
  const dish = new THREE.Mesh(
    track(new THREE.CylinderGeometry(2.4, 2.4, 0.04, 96)),
    track(new THREE.MeshPhysicalMaterial({ color: colors.dial, metalness: 0.9, roughness: 0.38 })),
  );
  dish.position.y = 0.49;
  dial.add(dish);
  const notchMat = track(new THREE.MeshBasicMaterial({ toneMapped: false }));
  const notch = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 24)), notchMat);
  notch.position.set(0, 0.52, -1.9);
  dial.add(notch);
  root.add(dial);

  // USB-C port, opposite the middle of the lights a 25 minute timer lights
  // up, so the side that faces you when it's running is the lit side.
  const portMount = new THREE.Group();
  portMount.rotation.y = -PORT_ANGLE;
  const port = new THREE.Mesh(
    track(new THREE.CapsuleGeometry(0.1, 0.48, 4, 12)),
    track(new THREE.MeshStandardMaterial({ color: '#111214', roughness: 0.7 })),
  );
  port.rotation.z = Math.PI / 2;
  port.position.set(0, 0.85, -3.08);
  port.scale.set(1, 1, 0.5);
  portMount.add(port);
  root.add(portMount);

  // Centre the object vertically so flips turn about its middle.
  root.children.forEach((child) => (child.position.y -= HEIGHT / 2));

  // Unlit glass is a dim frosted grey; gaps are darker still.
  const off = new THREE.Color('#77746e');
  const gap = new THREE.Color('#3b3a38');
  let ring = new THREE.Color(colors.ring);
  let lit = 0;
  const tmp = new THREE.Color();

  const paint = () => {
    for (let t = 0; t < cellOf.length; t++) {
      const cell = cellOf[t];
      if (cell < 0) tmp.copy(gap);
      else tmp.copy(off).lerp(ring, Math.min(Math.max(lit - cell, 0), 1));
      for (let k = 0; k < 3; k++) tmp.toArray(bandColors, (t * 3 + k) * 3);
    }
    bandGeo.attributes.color.needsUpdate = true;
    notchMat.color.copy(lit > 0 ? ring : off);
  };

  const setColors = (c: StintColors) => {
    bodyMat.color.set(c.body);
    dialMat.color.set(c.dial);
    (dish.material as THREE.MeshPhysicalMaterial).color.set(c.dial);
    ring = new THREE.Color(c.ring);
    paint();
  };

  paint();

  return {
    root,
    dial,
    setLit(count) {
      const next = Math.min(Math.max(count, 0), LIGHTS);
      if (next === lit) return;
      lit = next;
      paint();
    },
    setColors,
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}

/** A soft round shadow on the floor, painted once into a canvas texture. */
export function contactShadow() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.45)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.14)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(8.5, 8.5),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -HEIGHT / 2 - 0.01;
  return mesh;
}
