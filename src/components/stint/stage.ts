import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildStint, contactShadow, LIGHTS, type StintColors } from './model';

/**
 * Everything that changes from frame to frame, in one flat object so a stage
 * can tell cheaply whether anything moved and skip the render if not.
 */
export interface Pose {
  /** Minutes the dial is turned to, 0 to 90. */
  minutes: number;
  /** Lights on, 0 to 60. */
  lit: number;
  /** 0 is upright, 1 is face down. */
  flip: number;
  /** Turn of the whole object about its vertical axis, radians. */
  yaw: number;
  camera: [number, number, number];
  target: [number, number, number];
  shadow: boolean;
}

export const MAX_MINUTES = 90;

export function createStage(canvas: HTMLCanvasElement, colors: StintColors) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.03).texture;
  scene.environment = env;
  room.dispose();

  // One warm key light from above-left. The environment does the rest.
  const key = new THREE.DirectionalLight('#fff3e2', 1.6);
  key.position.set(-6, 10, 6);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);

  const stint = buildStint(colors);
  scene.add(stint.root);
  const shadow = contactShadow();
  scene.add(shadow);

  let last = '';

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    last = '';
  };

  const apply = (pose: Pose) => {
    // Clockwise seen from above, one full turn per 90 minutes.
    stint.dial.rotation.y = -(pose.minutes / MAX_MINUTES) * Math.PI * 2;
    stint.setLit(pose.lit);

    // A flip lifts the object as it turns, so it doesn't pass through the desk.
    const f = pose.flip;
    stint.root.rotation.set(f * Math.PI, pose.yaw, 0);
    stint.root.position.y = Math.sin(f * Math.PI) * 1.4;
    shadow.visible = pose.shadow;
    (shadow.material as THREE.MeshBasicMaterial).opacity = 1 - Math.sin(f * Math.PI) * 0.6;

    // Narrow screens get the camera pulled back so the object still fits.
    const pull = camera.aspect < 1 ? 1 + (1 - camera.aspect) * 0.9 : 1;
    const [tx, ty, tz] = pose.target;
    const [cx, cy, cz] = pose.camera;
    camera.position.set(tx + (cx - tx) * pull, ty + (cy - ty) * pull, tz + (cz - tz) * pull);
    camera.lookAt(tx, ty, tz);
  };

  return {
    resize,
    /** Renders if the pose differs from the last one drawn. */
    draw(pose: Pose) {
      const sig = JSON.stringify(pose);
      if (sig === last) return;
      last = sig;
      apply(pose);
      renderer.render(scene, camera);
    },
    setColors(next: StintColors) {
      stint.setColors(next);
      last = '';
    },
    dispose() {
      stint.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}

export type Stage = ReturnType<typeof createStage>;
export { LIGHTS };
