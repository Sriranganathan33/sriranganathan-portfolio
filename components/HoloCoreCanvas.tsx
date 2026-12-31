"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HoloCoreCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 50);
    camera.position.z = 7.4;

    const group = new THREE.Group();
    scene.add(group);

    const uniforms = {
      t: { value: 0 },
      p: { value: 0 },
    };

    const vertexShader = `
      uniform float t, p;
      varying float n;
      varying vec3 nn, vp;
      void main() {
        vec3 q = position;
        n = sin(q.x * 2.6 + t * 1.7) * sin(q.y * 3.1 + t * 1.3) * sin(q.z * 2.8 + t);
        q *= 1.0 + n * (0.22 + p * 0.55);
        vec4 m = modelViewMatrix * vec4(q, 1.0);
        nn = normalize(normalMatrix * normal);
        vp = -m.xyz;
        gl_Position = projectionMatrix * m;
      }
    `;

    const fragmentShader = `
      uniform float t;
      varying float n;
      varying vec3 nn, vp;
      void main() {
        float f = pow(1.0 - abs(dot(nn, normalize(vp))), 2.1);
        vec3 col = mix(vec3(0.08, 0.58, 0.85), vec3(0.55, 0.36, 0.96), smoothstep(-0.3, 0.6, n));
        col = mix(col, vec3(0.98, 0.57, 0.24), pow(max(0.0, n), 3.0) * 0.55);
        float scan = 0.88 + 0.12 * sin(vp.y * 38.0 + t * 5.0);
        gl_FragColor = vec4((col * (0.4 + f * 1.65)) * scan, 0.94);
      }
    `;

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.38, 32),
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        transparent: true,
      })
    );
    group.add(core);

    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.98, 1),
      new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        wireframe: true,
        transparent: true,
        opacity: 0.26,
      })
    );
    group.add(cage);

    const orbitals = [0, 1, 2].map((i) => {
      const o = new THREE.Group();
      const radius = 2.32 + i * 0.24;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.012, 8, 120),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0x2dd4bf : 0x3b82f6,
          transparent: true,
          opacity: 0.75,
        })
      );
      o.add(ring);

      [0, 1].forEach((j) => {
        const sat = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.12),
          new THREE.MeshBasicMaterial({
            color: j === 0 ? 0x22d3ee : 0xfb923c,
          })
        );
        sat.position.set(Math.cos(j * Math.PI) * radius, 0, 0);
        o.add(sat);
      });

      o.rotation.set(1.1 + i * 0.7, i * 0.9, 0);
      group.add(o);
      return o;
    });

    let dragX: number | null = null;
    let vx = 0.004;
    let mx = 0;
    let my = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragX = e.clientX;
      uniforms.p.value = 1;
    };
    const onPointerUp = () => {
      dragX = null;
    };
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      if (dragX !== null) {
        vx = (e.clientX - dragX) * 0.007;
        dragX = e.clientX;
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let lastWidth = 0;
    const syncSize = () => {
      if (!renderer) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h || w === lastWidth) return;
      lastWidth = w;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", syncSize);
    syncSize();

    let rafId = 0;
    const draw = (ms: number) => {
      syncSize();
      uniforms.t.value = ms * 0.001;
      uniforms.p.value *= 0.94;
      group.rotation.y += vx;
      vx += (0.004 - vx) * 0.04;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, my * 0.55, 0.08);
      cage.rotation.x = -ms * 0.0002;
      orbitals.forEach((o, i) => {
        o.rotation.z = ms * 0.00045 * (i + 1);
      });
      renderer?.render(scene, camera);
    };

    if (reducedMotion) {
      draw(0);
    } else {
      const loop = (ms: number) => {
        if (!document.hidden) draw(ms);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", syncSize);
      renderer?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive 3D holographic shader core. Drag to spin, tap to pulse."
      className="w-full h-[320px] md:h-[420px] cursor-grab active:cursor-grabbing touch-pan-y"
    />
  );
}
