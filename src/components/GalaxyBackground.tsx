import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createStarTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Texture();

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, 'rgba(245,248,252,0.82)');
  grad.addColorStop(0.42, 'rgba(220,229,238,0.22)');
  grad.addColorStop(1, 'rgba(220,229,238,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function GalaxyBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: true,
      });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.className = 'nishi-star-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    el.appendChild(renderer.domElement);

    const starTexture = createStarTexture();
    const count = window.innerWidth < 640 ? 520 : 1050;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
      const white = 0.88 + Math.random() * 0.12;
      colors[i * 3] = white;
      colors[i * 3 + 1] = white * (0.985 + Math.random() * 0.015);
      colors[i * 3 + 2] = white * (0.96 + Math.random() * 0.04);
      sizes[i] = 0.65 + Math.pow(Math.random(), 3) * 2.2;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('starSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('starPhase', new THREE.BufferAttribute(phases, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: \`
        attribute float starSize;
        attribute float starPhase;
        varying vec3 vColor;
        varying float vTwinkle;
        uniform float uTime;
        void main() {
          vColor = color;
          vTwinkle = 0.72 + 0.28 * sin(uTime * (0.35 + starPhase * 0.08) + starPhase);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = starSize * vTwinkle * (150.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      \`,
      fragmentShader: \`
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float radius = length(gl_PointCoord - vec2(0.5));
          float glow = (1.0 - smoothstep(0.02, 0.5, radius));
          float core = (1.0 - smoothstep(0.0, 0.16, radius));
          float alpha = (glow * 0.38 + core * 0.62) * vTwinkle;
          if (alpha < 0.025) discard;
          gl_FragColor = vec4(vColor, alpha);
        }
      \`,
      vertexColors: true,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let elapsed = 0;
    let disposed = false;

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 0.32;
      targetY = (event.clientY / window.innerHeight - 0.5) * 0.24;
    };

    const render = () => {
      if (disposed || document.hidden) return;
      if (!reducedMotion) {
        elapsed += 0.012;
        stars.rotation.y += 0.000035;
        stars.rotation.x += 0.000012;
        material.uniforms.uTime.value = elapsed;
        camera.position.x += (targetX - camera.position.x) * 0.025;
        camera.position.y += (-targetY - camera.position.y) * 0.025;
        camera.lookAt(0, 0, 0);
      }
      renderer?.render(scene, camera);
      if (!reducedMotion) frame = requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else {
        render();
      }
    };

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    if (!reducedMotion) window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      geometry.dispose();
      material.dispose();
      starTexture.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div ref={mountRef} className="nishi-galaxy-background" aria-hidden="true">
      <div className="nishi-moon-halo">
        <div className="nishi-moon" />
      </div>
    </div>
  );
}
