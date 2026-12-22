import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel copper rim lighting over dark obsidian core
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    // Subtle animated scan band across facets
    float band = 0.5 + 0.5 * sin(vLocalPos.y * 5.0 - uTime * 1.4);

    vec3 obsidian = vec3(0.048, 0.040, 0.036);
    vec3 copper   = vec3(0.761, 0.416, 0.239);
    vec3 amber    = vec3(0.953, 0.820, 0.612);

    vec3 base = mix(obsidian, copper * 0.45, band * 0.35);
    vec3 color = mix(base, mix(copper, amber, fresnel), clamp(fresnel * 1.15, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function ObsidianSculpture({ paused = false }) {
  const mountRef = useRef(null);
  const pausedRef = useRef(paused);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 1) / (container.clientHeight || 1),
      0.1,
      50
    );
    camera.position.set(0, 0.1, 6.2);

    // Master assembly group for interactive drag-to-orbit
    const assembly = new THREE.Group();
    scene.add(assembly);

    // 1. Inner Obsidian Faceted Core with custom Fresnel Shader
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreUniforms = { uTime: { value: 0 } };
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: coreUniforms,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(coreMesh);

    // 2. Crisp Wireframe Cage around Core
    const cageGeo = new THREE.IcosahedronGeometry(1.26, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xe59a42,
      transparent: true,
      opacity: 0.42,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    assembly.add(cageLines);

    // 3. Precision Orbital Astrolabe Rings
    const ring1Geo = new THREE.TorusGeometry(1.78, 0.014, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xc26a3d,
      transparent: true,
      opacity: 0.72,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    assembly.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.08, 0.01, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xf3d19c,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    assembly.add(ring2);

    // 4. Subtle Floating Copper Ember Nodes
    const particleCount = 64;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xf3d19c,
      size: 0.036,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    assembly.add(particles);

    // Pointer interaction state (drag to spin + gentle hover parallax)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.0025;
    let velY = 0.0045;
    let hoverX = 0;
    let hoverY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      setDragging(true);
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width && rect.height) {
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
      }

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      velY = dx * 0.011;
      velX = dy * 0.011;
      assembly.rotation.y += velY;
      assembly.rotation.x += velX;
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      setDragging(false);
      container.releasePointerCapture?.(e.pointerId);
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const updateSize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let animId = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !prefersReducedMotion) {
        coreUniforms.uTime.value += dt;

        if (!isDragging) {
          // Momentum decay back toward gentle idle spin
          velY += (0.0042 - velY) * 0.03;
          velX += (0.0012 - velX) * 0.03;
          assembly.rotation.y += velY;
          assembly.rotation.x += velX;
        }

        ring1.rotation.z += dt * 0.24;
        ring2.rotation.y -= dt * 0.18;
        cageLines.rotation.y -= dt * 0.1;
        particles.rotation.y += dt * 0.06;

        // Subtle magnetic parallax toward cursor
        camera.position.x += (hoverX - camera.position.x) * 0.05;
        camera.position.y += (-hoverY + 0.1 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ringMat1.dispose();
      ring2Geo.dispose();
      ringMat2.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Interactive 3D obsidian and copper astrolabe sculpture — drag to rotate"
      className={`relative h-full w-full select-none touch-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    />
  );
}
