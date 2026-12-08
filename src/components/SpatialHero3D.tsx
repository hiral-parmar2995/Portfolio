import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getPaletteMeta, type ColorPaletteId, type ThemeMode } from '../theme/themeConfig';

const _pointer = new THREE.Vector2(0, 0);

interface SpatialHero3DProps {
  themeMode: ThemeMode;
  paletteId: ColorPaletteId;
}

export function SpatialHero3D({ themeMode, paletteId }: SpatialHero3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const applyThemeRef = useRef<((mode: ThemeMode, pal: ColorPaletteId) => void) | null>(null);

  useEffect(() => {
    applyThemeRef.current?.(themeMode, paletteId);
  }, [themeMode, paletteId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const initialColors = getPaletteMeta(paletteId).three[themeMode];

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(initialColors.fog, 0.055);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 9.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    let grid = new THREE.GridHelper(34, 34, initialColors.gridMain, initialColors.gridSub);
    grid.position.y = -2.2;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = themeMode === 'dark' ? 0.25 : 0.35;
    worldGroup.add(grid);

    const nodeCount = 72;
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const basePositions: Array<{ x: number; y: number; z: number; phase: number }> = [];

    for (let i = 0; i < nodeCount; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.346) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      const x = (rx - 0.5) * 18;
      const y = (ry - 0.35) * 5.2;
      const z = (rz - 0.5) * 12 - 1.5;

      basePositions.push({ x, y, z, phase: i * 0.45 });

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(i % 5 === 0 ? 1.4 : 0.75);
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, dummy.matrix);

      color.setHex(i % 4 === 0 ? initialColors.accent : initialColors.nodeNeutral);
      instancedNodes.setColorAt(i, color);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    instancedNodes.frustumCulled = false;
    worldGroup.add(instancedNodes);

    const linePts: THREE.Vector3[] = [];
    for (let i = 0; i < 20; i++) {
      const a = basePositions[i * 3];
      const b = basePositions[(i * 3 + 7) % nodeCount];
      linePts.push(new THREE.Vector3(a.x, a.y, a.z), new THREE.Vector3(b.x, b.y, b.z));
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lineMat = new THREE.LineBasicMaterial({
      color: initialColors.accent,
      transparent: true,
      opacity: themeMode === 'dark' ? 0.18 : 0.24,
    });
    const webLines = new THREE.LineSegments(lineGeo, lineMat);
    worldGroup.add(webLines);

    applyThemeRef.current = (mode: ThemeMode, pal: ColorPaletteId) => {
      const c = getPaletteMeta(pal).three[mode];
      if (scene.fog) scene.fog.color.setHex(c.fog);
      lineMat.color.setHex(c.accent);
      lineMat.opacity = mode === 'dark' ? 0.18 : 0.24;

      for (let i = 0; i < nodeCount; i++) {
        color.setHex(i % 4 === 0 ? c.accent : c.nodeNeutral);
        instancedNodes.setColorAt(i, color);
      }
      if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;

      // Rebuild grid helper cleanly for crisp axis/subgrid colors
      worldGroup.remove(grid);
      grid.geometry.dispose();
      (grid.material as THREE.Material).dispose();
      grid = new THREE.GridHelper(34, 34, c.gridMain, c.gridSub);
      grid.position.y = -2.2;
      (grid.material as THREE.Material).transparent = true;
      (grid.material as THREE.Material).opacity = mode === 'dark' ? 0.25 : 0.35;
      worldGroup.add(grid);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const targetCamX = prefersReducedMotion ? 0 : _pointer.x * 0.85;
      const targetCamY = prefersReducedMotion ? 2.2 : 2.2 + _pointer.y * 0.45;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, dt);
      camera.lookAt(0, -0.2, 0);

      if (!prefersReducedMotion) {
        worldGroup.rotation.y = Math.sin(elapsed * 0.14) * 0.06;
        for (let i = 0; i < nodeCount; i++) {
          const p = basePositions[i];
          dummy.position.set(p.x, p.y + Math.sin(elapsed * 0.9 + p.phase) * 0.12, p.z);
          dummy.rotation.y = elapsed * 0.5 + p.phase;
          dummy.scale.setScalar(i % 5 === 0 ? 1.4 : 0.75);
          dummy.updateMatrix();
          instancedNodes.setMatrixAt(i, dummy.matrix);
        }
        instancedNodes.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      grid.geometry.dispose();
      (grid.material as THREE.Material).dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85"
    />
  );
}
