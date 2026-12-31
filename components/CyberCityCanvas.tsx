"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CyberCityCanvas() {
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
    const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 120);
    scene.fog = new THREE.Fog(0x03111a, 15, 75);

    const small = window.innerWidth < 768;
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const edgeGeo = new THREE.EdgesGeometry(boxGeo);
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x03141c });
    const neonMats = [0x2dd4bf, 0x3b82f6, 0x8b5cf6].map(
      (col) => new THREE.LineBasicMaterial({ color: col })
    );

    const buildings: THREE.Mesh[] = [];
    const count = small ? 60 : 120;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(boxGeo, darkMat);
      const h = 2 + Math.pow(Math.random(), 2) * 12;
      const side = i % 2 === 0 ? 1 : -1;
      m.add(new THREE.LineSegments(edgeGeo, neonMats[i % 3]));
      m.scale.set(1 + Math.random() * 2, h, 1 + Math.random() * 2);
      m.position.set(
        side * (5.5 + Math.random() * 18),
        h / 2 - 5,
        -Math.random() * 80
      );
      scene.add(m);
      buildings.push(m);
    }

    const grid = new THREE.GridHelper(160, 80, 0x2dd4bf, 0x0f3b4a);
    grid.position.y = -5;
    scene.add(grid);

    const streaks: THREE.Mesh[] = [];
    for (let i = 0; i < (small ? 20 : 38); i++) {
      const m = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0x22d3ee : 0xfb923c,
        })
      );
      m.scale.set(0.07, 0.07, 1.6);
      m.position.set(
        (Math.random() - 0.5) * 10,
        Math.random() * 8 - 3,
        -Math.random() * 80
      );
      scene.add(m);
      streaks.push(m);
    }

    let mx = 0;
    let my = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);
    onResize();

    let x = 0;
    let y = 0;
    let last = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!reducedMotion) {
        x += (mx - x) * 0.05;
        y += (my - y) * 0.05;

        buildings.forEach((m) => {
          m.position.z += dt * 4.5;
          if (m.position.z > 6) m.position.z -= 86;
        });

        streaks.forEach((m, i) => {
          m.position.z += dt * (i % 2 === 0 ? 24 : -18);
          if (m.position.z > 6) m.position.z = -80;
          if (m.position.z < -80) m.position.z = 5;
        });

        grid.position.z = (now * 0.004) % 2;
      }

      camera.position.set(x * 2.5, 1 - y * 1.5, 6);
      camera.lookAt(x * 0.8, 1, -20);
      renderer?.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(performance.now());
    } else {
      const loop = (now: number) => {
        if (!document.hidden) {
          renderFrame(now);
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-25"
    />
  );
}
