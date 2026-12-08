import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowUpRight, Layers, BrainCircuit, Trophy } from 'lucide-react';
import type { WorkCategory } from '../data/portfolioData';

interface PillarSpec {
  id: string;
  index: string;
  title: string;
  category: WorkCategory;
  metrics: string;
  summary: string;
  stackLine: string;
  ctaLabel: string;
  icon: 'layers' | 'brain' | 'trophy';
}

const PILLARS: PillarSpec[] = [
  {
    id: 'pillar-fullstack',
    index: '01',
    title: 'Full-Stack & Software Systems',
    category: 'Full-Stack & Software',
    metrics: '7 Applications · MERN · MEAN · React Native · Django · .NET',
    summary:
      'End-to-end web & mobile apps, RESTful APIs, MongoDB & SQL Server schemas, and structured backend architecture.',
    stackLine: 'React.js · React Native · Angular · Node.js · MongoDB · Python · C#',
    ctaLabel: 'Filter Full-Stack Work',
    icon: 'layers',
  },
  {
    id: 'pillar-aiml',
    index: '02',
    title: 'AI, Computer Vision & NLP',
    category: 'AI & ML',
    metrics: '3 ML Systems · ~140k Faces · CICIDS2017 · NLP',
    summary:
      'Deepfake image classification with PyTorch & Grad-CAM, network threat detection, and legal text summarization.',
    stackLine: 'PyTorch · OpenCV · Pandas · Streamlit · Scikit-Learn',
    ctaLabel: 'Filter AI & ML Work',
    icon: 'brain',
  },
  {
    id: 'pillar-hackathons',
    index: '03',
    title: 'Hackathons & Sports Analytics',
    category: 'Hackathons & Innovation',
    metrics: '3 Events · 867 Matches · 200,961 Deliveries',
    summary:
      'ProofPath career platform, LedgerLine AP agent safety concept, and pressure-reliability cricket modeling.',
    stackLine: 'React · Express · Google Colab · Empirical-Bayes',
    ctaLabel: 'Filter Hackathons',
    icon: 'trophy',
  },
];

interface ThreePillars3DProps {
  onSelectCategory: (category: WorkCategory) => void;
}

export function ThreePillars3D({ onSelectCategory }: ThreePillars3DProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);
  const dragStateRef = useRef<{
    activeIdx: number | null;
    prevX: number;
    prevY: number;
  }>({ activeIdx: null, prevX: 0, prevY: 0 });
  const targetRotationsRef = useRef<Array<{ rx: number; ry: number }>>([
    { rx: 0.35, ry: -0.4 },
    { rx: 0.25, ry: 0.35 },
    { rx: 0.38, ry: -0.25 },
  ]);
  const hoveredCardRef = useRef<number | null>(null);
  const [cardTilts, setCardTilts] = useState<Array<{ rx: number; ry: number }>>([
    { rx: 0, ry: 0 },
    { rx: 0, ry: 0 },
    { rx: 0, ry: 0 },
  ]);

  useEffect(() => {
    const gridEl = gridRef.current;
    const canvasEl = canvasRef.current;
    if (!gridEl || !canvasEl) return;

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

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const disposables: Array<{ dispose: () => void }> = [envTex];

    // Build 3 independent mini-scenes rendered into the 3 card viewports via ScissorTest
    const buildSubScene = (index: number) => {
      const scene = new THREE.Scene();
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(36, 1.8, 0.1, 50);
      camera.position.set(0, 0.4, 4.4);
      camera.lookAt(0, 0, 0);

      const hemi = new THREE.HemisphereLight(0xe4e4e7, 0x09090b, 0.75);
      scene.add(hemi);

      const key = new THREE.DirectionalLight(0xffffff, 2.0);
      key.position.set(3, 4, 4);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0x10b981, 1.9);
      rim.position.set(-3, -1, -3);
      scene.add(rim);

      const group = new THREE.Group();
      scene.add(group);

      const darkMetal = new THREE.MeshStandardMaterial({
        color: 0x18181b,
        metalness: 0.88,
        roughness: 0.24,
      });
      const emeraldMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.65,
        metalness: 0.35,
        roughness: 0.22,
      });
      const silverLineMat = new THREE.LineBasicMaterial({
        color: 0x52525b,
        transparent: true,
        opacity: 0.75,
      });
      const emeraldLineMat = new THREE.LineBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.8,
      });
      disposables.push(darkMetal, emeraldMat, silverLineMat, emeraldLineMat);

      if (index === 0) {
        // 01: Full-Stack Layered Architecture (3 suspended stack plates + emerald data bus)
        const plateGeo = new THREE.BoxGeometry(1.75, 0.14, 1.25);
        const plateEdges = new THREE.EdgesGeometry(plateGeo);
        disposables.push(plateGeo, plateEdges);

        [-0.58, 0, 0.58].forEach((yPos, layerIdx) => {
          const plate = new THREE.Mesh(plateGeo, darkMetal);
          plate.position.y = yPos;
          group.add(plate);

          const edges = new THREE.LineSegments(
            plateEdges,
            layerIdx === 1 ? emeraldLineMat : silverLineMat
          );
          edges.position.y = yPos;
          group.add(edges);
        });

        const pillarGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.45, 12);
        disposables.push(pillarGeo);
        [
          [-0.68, -0.45],
          [0.68, -0.45],
          [-0.68, 0.45],
          [0.68, 0.45],
        ].forEach(([px, pz]) => {
          const post = new THREE.Mesh(pillarGeo, emeraldMat);
          post.position.set(px, 0, pz);
          group.add(post);
        });
      } else if (index === 1) {
        // 02: AI / ML Neural Tensor Core (faceted core + geodesic cage + orbital tensor rings)
        const coreGeo = new THREE.OctahedronGeometry(0.55, 0);
        const core = new THREE.Mesh(coreGeo, emeraldMat);
        group.add(core);

        const shellGeo = new THREE.IcosahedronGeometry(1.02, 1);
        const shellEdges = new THREE.EdgesGeometry(shellGeo);
        const shell = new THREE.LineSegments(shellEdges, silverLineMat);
        group.add(shell);

        const ringGeo = new THREE.TorusGeometry(1.24, 0.025, 12, 64);
        const ring1 = new THREE.Mesh(ringGeo, darkMetal);
        ring1.rotation.x = Math.PI / 3;
        group.add(ring1);

        const ring2 = new THREE.Mesh(ringGeo, emeraldMat);
        ring2.scale.setScalar(0.84);
        ring2.rotation.y = Math.PI / 2.5;
        group.add(ring2);

        const nodeGeo = new THREE.SphereGeometry(0.045, 10, 10);
        const pos = shellGeo.getAttribute('position');
        const seen: THREE.Vector3[] = [];
        for (let i = 0; i < pos.count; i++) {
          const vx = pos.getX(i);
          const vy = pos.getY(i);
          const vz = pos.getZ(i);
          if (
            !seen.some(
              (v) =>
                Math.abs(v.x - vx) < 0.02 &&
                Math.abs(v.y - vy) < 0.02 &&
                Math.abs(v.z - vz) < 0.02
            )
          ) {
            seen.push(new THREE.Vector3(vx, vy, vz));
          }
        }
        const inst = new THREE.InstancedMesh(nodeGeo, emeraldMat, seen.length);
        const dummy = new THREE.Object3D();
        seen.forEach((v, idx) => {
          dummy.position.copy(v);
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);
        });
        inst.instanceMatrix.needsUpdate = true;
        inst.computeBoundingSphere();
        group.add(inst);

        disposables.push(coreGeo, shellGeo, shellEdges, ringGeo, nodeGeo);
      } else {
        // 03: Hackathons & Analytics Telemetry Cluster (stepped 3D chart columns + orbital ring)
        const baseGeo = new THREE.CylinderGeometry(1.18, 1.24, 0.1, 32);
        const base = new THREE.Mesh(baseGeo, darkMetal);
        base.position.y = -0.65;
        group.add(base);

        const barGeo = new THREE.BoxGeometry(0.24, 1, 0.24);
        const barEdges = new THREE.EdgesGeometry(barGeo);
        const heights = [0.55, 0.95, 1.35, 0.8, 1.15];
        const offsets = [-0.62, -0.31, 0, 0.31, 0.62];

        heights.forEach((h, bIdx) => {
          const isPeak = bIdx === 2 || bIdx === 4;
          const bar = new THREE.Mesh(barGeo, isPeak ? emeraldMat : darkMetal);
          bar.scale.y = h;
          bar.position.set(offsets[bIdx], -0.6 + h / 2, (bIdx % 2 === 0 ? 1 : -1) * 0.18);
          group.add(bar);

          const edge = new THREE.LineSegments(barEdges, isPeak ? emeraldLineMat : silverLineMat);
          edge.scale.y = h;
          edge.position.copy(bar.position);
          group.add(edge);
        });

        const arcGeo = new THREE.TorusGeometry(1.22, 0.02, 12, 64);
        const arc = new THREE.Mesh(arcGeo, emeraldMat);
        arc.rotation.x = Math.PI / 2.4;
        arc.rotation.y = -0.25;
        group.add(arc);

        disposables.push(baseGeo, barGeo, barEdges, arcGeo);
      }

      return { scene, camera, group };
    };

    const subScenes = [0, 1, 2].map(buildSubScene);
    const currentRotations = [
      { rx: 0.35, ry: -0.4 },
      { rx: 0.25, ry: 0.35 },
      { rx: 0.38, ry: -0.25 },
    ];

    const syncCanvasSize = () => {
      const w = gridEl.clientWidth;
      const h = gridEl.clientHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h, false);
      }
    };

    syncCanvasSize();
    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(gridEl);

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
      if (disposed || !gridEl) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const gridRect = gridEl.getBoundingClientRect();
      const canvasWidth = gridEl.clientWidth;
      const canvasHeight = gridEl.clientHeight;

      if (canvasWidth > 0 && canvasHeight > 0) {
        renderer.setScissorTest(false);
        renderer.clear();
        renderer.setScissorTest(true);

        subScenes.forEach((sub, idx) => {
          const slot = slotRefs.current[idx];
          if (!slot) return;
          const rect = slot.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;

          const left = rect.left - gridRect.left;
          const top = rect.top - gridRect.top;
          // WebGL viewport origin is bottom-left
          const bottom = canvasHeight - (top + rect.height);

          if (!prefersReducedMotion && dragStateRef.current.activeIdx !== idx) {
            const speed = hoveredCardRef.current === idx ? 0.85 : 0.32;
            targetRotationsRef.current[idx].ry += dt * speed;
          }

          currentRotations[idx].rx = THREE.MathUtils.damp(
            currentRotations[idx].rx,
            targetRotationsRef.current[idx].rx,
            7,
            dt
          );
          currentRotations[idx].ry = THREE.MathUtils.damp(
            currentRotations[idx].ry,
            targetRotationsRef.current[idx].ry,
            7,
            dt
          );

          sub.group.rotation.x = currentRotations[idx].rx;
          sub.group.rotation.y = currentRotations[idx].ry;
          sub.group.position.y = prefersReducedMotion
            ? 0
            : Math.sin(elapsed * 1.2 + idx * 1.4) * 0.06;

          const targetScale = hoveredCardRef.current === idx ? 1.08 : 1.0;
          const nextScale = THREE.MathUtils.damp(sub.group.scale.x, targetScale, 8, dt);
          sub.group.scale.setScalar(nextScale);

          sub.camera.aspect = rect.width / rect.height;
          sub.camera.updateProjectionMatrix();

          renderer.setViewport(left, bottom, rect.width, rect.height);
          renderer.setScissor(left, bottom, rect.width, rect.height);
          renderer.render(sub.scene, sub.camera);
        });
      }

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
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  const handleCardPointerMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current.activeIdx === idx) {
      const dx = e.clientX - dragStateRef.current.prevX;
      const dy = e.clientY - dragStateRef.current.prevY;
      dragStateRef.current.prevX = e.clientX;
      dragStateRef.current.prevY = e.clientY;
      targetRotationsRef.current[idx].ry += dx * 0.012;
      targetRotationsRef.current[idx].rx = THREE.MathUtils.clamp(
        targetRotationsRef.current[idx].rx + dy * 0.008,
        -0.9,
        0.9
      );
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilts((prev) =>
      prev.map((t, i) =>
        i === idx ? { rx: Number((-py * 5.5).toFixed(2)), ry: Number((px * 5.5).toFixed(2)) } : t
      )
    );
  };

  const handleCardPointerLeave = (idx: number) => {
    hoveredCardRef.current = null;
    if (dragStateRef.current.activeIdx === idx) {
      dragStateRef.current.activeIdx = null;
    }
    setCardTilts((prev) => prev.map((t, i) => (i === idx ? { rx: 0, ry: 0 } : t)));
  };

  return (
    <div ref={gridRef} className="relative">
      {/* Single shared transparent WebGL overlay mapped directly onto the 3 card viewports */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const IconComponent =
            pillar.icon === 'layers'
              ? Layers
              : pillar.icon === 'brain'
                ? BrainCircuit
                : Trophy;
          const tilt = cardTilts[idx];

          return (
            <div
              key={pillar.id}
              onPointerEnter={() => {
                hoveredCardRef.current = idx;
              }}
              onPointerMove={(e) => handleCardPointerMove(idx, e)}
              onPointerLeave={() => handleCardPointerLeave(idx)}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="group relative flex flex-col justify-between rounded-xl border border-[#1F1F23] bg-[#0E0E11] transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#10B981]/50 hover:bg-[#111115]"
            >
              {/* Interactive 3D Model Viewport Slot inside the Card */}
              <div
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                onPointerDown={(e) => {
                  dragStateRef.current = {
                    activeIdx: idx,
                    prevX: e.clientX,
                    prevY: e.clientY,
                  };
                }}
                onPointerUp={() => {
                  dragStateRef.current.activeIdx = null;
                }}
                title="Drag to rotate 3D model"
                className="relative h-48 w-full cursor-grab border-b border-[#1F1F23] bg-[#0B0B0D] active:cursor-grabbing"
              >
                <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-mono text-[#71717A]">
                  <span>{pillar.index}. Interactive 3D</span>
                  <span>Drag to orbit</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#10B981]">
                      <IconComponent className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pillar.category}</span>
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F4F4F5]">
                    {pillar.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-[#D4D4D8] tabular-nums">
                    {pillar.metrics}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#1F1F23] pt-4">
                  <p className="font-mono text-xs text-[#71717A]">{pillar.stackLine}</p>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(pillar.category);
                      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981] transition-colors hover:text-[#34D399] focus-visible:outline-2 focus-visible:outline-[#10B981]"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
