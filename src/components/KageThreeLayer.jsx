import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSoftGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 240, 196, 1)');
  grad.addColorStop(0.35, 'rgba(245, 196, 98, 0.72)');
  grad.addColorStop(0.7, 'rgba(210, 148, 52, 0.18)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Kage (ThreeUI)-style Three.js 3D WebGL atmospheric layer:
 * - Dynamic 3D golden dust motes drifting through the library air
 * - Warm flickering candlelight glow sprites
 * - Subtle mouse-driven 3D camera parallax (respects prefers-reduced-motion)
 */
export function KageThreeLayer({ isOverlayActive, windActive = false, timeOfDay = 'day' }) {
  const containerRef = useRef(null);
  const windRef = useRef(windActive);
  const timeRef = useRef(timeOfDay);

  useEffect(() => {
    windRef.current = windActive;
  }, [windActive]);

  useEffect(() => {
    timeRef.current = timeOfDay;
  }, [timeOfDay]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0, 8);

    const glowTexture = createSoftGlowTexture();

    // Dynamic 3D Golden Dust Motes
    const moteCount = 95;
    const positions = new Float32Array(moteCount * 3);
    const speeds = new Float32Array(moteCount);
    const phases = new Float32Array(moteCount);

    for (let i = 0; i < moteCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speeds[i] = 0.08 + Math.random() * 0.14;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const moteMat = new THREE.PointsMaterial({
      size: 0.16,
      map: glowTexture,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color('#f7cf78'),
    });

    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Night-mode Glowing Fireflies
    const fireflyCount = 42;
    const ffPositions = new Float32Array(fireflyCount * 3);
    const ffPhases = new Float32Array(fireflyCount);
    for (let i = 0; i < fireflyCount; i += 1) {
      ffPositions[i * 3] = (Math.random() - 0.5) * 13;
      ffPositions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      ffPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      ffPhases[i] = Math.random() * Math.PI * 2;
    }

    const fireflyGeo = new THREE.BufferGeometry();
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));

    const fireflyMat = new THREE.PointsMaterial({
      size: 0.24,
      map: glowTexture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color('#c8f77c'),
    });

    const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
    scene.add(fireflies);

    // Subtle mouse parallax state
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    const handlePointerMove = (event) => {
      if (reducedMotion || isOverlayActive) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = nx * 0.28;
      pointer.targetY = -ny * 0.18;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    let rafId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const delta = Math.min(clock.getDelta(), 0.05);

      if (!reducedMotion) {
        const posAttr = moteGeo.getAttribute('position');
        const breeze = windRef.current ? 1 : 0;
        for (let i = 0; i < moteCount; i += 1) {
          let y = posAttr.getY(i) + speeds[i] * delta * (1 + breeze * 0.65);
          let x =
            posAttr.getX(i) +
            Math.sin(elapsed * 0.5 + phases[i]) * 0.0025 +
            breeze * delta * 0.55;
          if (y > 4.2) y = -4.2;
          if (x > 7.2) x = -7.2;
          posAttr.setXY(i, x, y);
        }
        posAttr.needsUpdate = true;

        // Animate glowing fireflies in Night mode
        const isNight = timeRef.current === 'night';
        const targetFfOpacity = isNight ? 0.72 + Math.sin(elapsed * 2.2) * 0.18 : 0;
        fireflyMat.opacity += (targetFfOpacity - fireflyMat.opacity) * 0.08;

        if (fireflyMat.opacity > 0.01) {
          const ffAttr = fireflyGeo.getAttribute('position');
          for (let i = 0; i < fireflyCount; i += 1) {
            const phase = ffPhases[i];
            const fx =
              ffAttr.getX(i) +
              Math.sin(elapsed * 0.9 + phase) * 0.006 +
              breeze * delta * 0.35;
            const fy = ffAttr.getY(i) + Math.cos(elapsed * 1.1 + phase * 1.3) * 0.005;
            ffAttr.setXY(i, fx > 7 ? -7 : fx < -7 ? 7 : fx, fy);
          }
          ffAttr.needsUpdate = true;
        }

        pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
        pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;
        camera.position.x = pointer.currentX;
        camera.position.y = pointer.currentY;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      moteGeo.dispose();
      moteMat.dispose();
      fireflyGeo.dispose();
      fireflyMat.dispose();
      if (glowTexture) glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isOverlayActive]);

  return <div ref={containerRef} className="kage-three-layer" aria-hidden="true" />;
}
